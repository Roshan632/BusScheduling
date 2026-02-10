//This down one for leaflet map integration functions and bus CRUD operations
const Bus = require("../../model/busModel");
const Review = require("../../model/reviewModel");
const fs = require("fs");
const mongoose = require("mongoose");
const fetch = require("node-fetch"); // npm i node-fetch@2

/* -------------------------------- HELPERS -------------------------------- */

// Get coordinates from place name (OpenStreetMap)
async function getLatLng(placeName) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(placeName)}`;
    const res = await fetch(url, {
      headers: { "User-Agent": "BusSchedulingApp/1.0" },
    });
    const data = await res.json();

    if (data && data.length > 0) {
      return {
        lat: Number(data[0].lat),
        lng: Number(data[0].lon),
      };
    }
  } catch (err) {
    console.error("Geocoding error:", err);
  }
  return null;
}

// Safe JSON parse
function parseJSON(val) {
  if (!val) return null;
  if (typeof val === "string") return JSON.parse(val);
  return val;
}

// Normalize route: from → path → to
function buildRoute(from, path = [], to) {
  const route = [];

  if (from?.lat && from?.lng) {
    route.push({
      placeName: from.placeName,
      time: from.time,
      lat: Number(from.lat),
      lng: Number(from.lng),
    });
  }

  if (Array.isArray(path)) {
    path.forEach((stop) => {
      if (stop.lat && stop.lng) {
        route.push({
          placeName: stop.placeName,
          time: stop.time,
          lat: Number(stop.lat),
          lng: Number(stop.lng),
        });
      }
    });
  }

  if (to?.lat && to?.lng) {
    route.push({
      placeName: to.placeName,
      time: to.time,
      lat: Number(to.lat),
      lng: Number(to.lng),
    });
  }

  return route;
}

/* -------------------------------- CREATE BUS -------------------------------- */

exports.createBusPost = async (req, res) => {
  try {
    const { validateBus } = require("../../middleware/validate");

    const busName = req.body.busName;
    const from = parseJSON(req.body.from);
    const to = parseJSON(req.body.to);
    const path = parseJSON(req.body.path);

    const error = validateBus({ busName, from, to, path });
    if (error) return res.status(400).json({ message: error });

    if (!busName || !from || !to)
      return res.status(400).json({ message: "All fields are required" });

    // Coordinates
    const fromCoords = await getLatLng(from.placeName);
    const toCoords = await getLatLng(to.placeName);
    if (!fromCoords || !toCoords)
      return res.status(400).json({ message: "Invalid from/to location" });

    // Path stops
    const pathWithCoords = [];
    if (Array.isArray(path)) {
      for (const stop of path) {
        const coords = await getLatLng(stop.placeName);
        if (!coords) continue;
        pathWithCoords.push({ ...stop, ...coords });
      }
    }

    const bus = await Bus.create({
      busName,
      driver: req.user._id,
      from: { ...from, ...fromCoords },
      to: { ...to, ...toCoords },
      path: pathWithCoords,
      image: req.file ? req.file.path.replace(/\\/g, "/") : "",
      status: "available",
    });

    res.status(201).json({ message: "Bus created successfully", data: bus });
  } catch (err) {
    console.error("CREATE BUS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/* -------------------------------- GET ALL BUS -------------------------------- */

exports.getAllPosts = async (req, res) => {
  const buses = await Bus.find()
    .populate("driver", "userName")
    .populate({
      path: "reviews",
      populate: { path: "user_id", select: "userName" },
    });

  res.json({ data: buses });
};

/* -------------------------------- GET ONE BUS -------------------------------- */

exports.getOnePost = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ FIX CastError
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid bus ID" });
    }

    const bus = await Bus.findById(id)
      .populate("driver", "userName")
      .populate({
        path: "reviews",
        populate: { path: "user_id", select: "userName" },
      });

    if (!bus) return res.status(404).json({ message: "Bus not found" });

    // 🔥 IMPORTANT: attach full route for Leaflet
    const route = buildRoute(bus.from, bus.path, bus.to);

    res.status(200).json({
      data: {
        ...bus.toObject(),
        route, // frontend should use this
      },
    });
  } catch (err) {
    console.error("GET ONE BUS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* -------------------------------- UPDATE BUS -------------------------------- */

exports.updateBusPost = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid bus ID" });

    const bus = await Bus.findById(id);
    if (!bus) return res.status(404).json({ message: "Bus not found" });

    if (bus.driver.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Unauthorized" });

    const from = parseJSON(req.body.from);
    const to = parseJSON(req.body.to);
    const path = parseJSON(req.body.path);

    const updateData = {};

    if (req.body.busName) updateData.busName = req.body.busName;

    if (from?.placeName) {
      const coords = await getLatLng(from.placeName);
      updateData.from = { ...from, ...coords };
    }

    if (to?.placeName) {
      const coords = await getLatLng(to.placeName);
      updateData.to = { ...to, ...coords };
    }

    if (Array.isArray(path)) {
      const pathWithCoords = [];
      for (const stop of path) {
        const coords = await getLatLng(stop.placeName);
        if (!coords) continue;
        pathWithCoords.push({ ...stop, ...coords });
      }
      updateData.path = pathWithCoords;
    }

    if (req.file) {
      if (bus.image && fs.existsSync(bus.image)) fs.unlinkSync(bus.image);
      updateData.image = req.file.path.replace(/\\/g, "/");
    }

    const updatedBus = await Bus.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ message: "Bus updated successfully", data: updatedBus });
  } catch (err) {
    console.error("UPDATE BUS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/* -------------------------------- DELETE BUS -------------------------------- */

exports.deletePost = async (req, res) => {
  const bus = await Bus.findById(req.params.id);
  if (!bus) return res.status(404).json({ message: "Bus not found" });

  if (bus.image && fs.existsSync(bus.image)) fs.unlinkSync(bus.image);
  await bus.deleteOne();

  res.json({ message: "Bus deleted" });
};

/* -------------------------------- MY BUSES -------------------------------- */

exports.getMyBusPosts = async (req, res) => {
  try {
    const buses = await Bus.find({ driver: req.user._id }).populate("driver", "userName");
    res.status(200).json({ data: buses });
  } catch {
    res.status(500).json({ message: "Failed to fetch my buses" });
  }
};

/* -------------------------------- SEARCH BUS -------------------------------- */

exports.searchBus = async (req, res) => {
  const { from, to } = req.query;
  const buses = await Bus.find({
    "from.placeName": from,
    "to.placeName": to,
  });
  res.json({ data: buses });
};

/* -------------------------------- UPDATE STATUS -------------------------------- */

exports.updateBusStatus = async (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ message: "Status is required" });

  const bus = await Bus.findById(req.params.id);
  if (!bus) return res.status(404).json({ message: "Bus not found" });

  if (bus.driver.toString() !== req.user._id.toString())
    return res.status(403).json({ message: "Unauthorized" });

  bus.status = status;
  await bus.save();

  res.status(200).json({ message: "Status updated", status: bus.status });
};
