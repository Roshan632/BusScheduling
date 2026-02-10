


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api.jsx";
import { FaPlus, FaTrash } from "react-icons/fa";

import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Map Marker Icon
const busStopIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

// StopSelector Component for setting lat/lng on map click
const StopSelector = ({ path, setPath }) => {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      const lastIndex = path.length - 1;
      const updatedPath = [...path];
      updatedPath[lastIndex] = {
        ...updatedPath[lastIndex],
        lat,
        lng,
      };
      setPath(updatedPath);
    },
  });
  return null;
};

const CreatePostForm = () => {
  const editPost = JSON.parse(localStorage.getItem("editPost") || "null");
  const isEdit = Boolean(editPost?._id);

  const navigate = useNavigate();

  const [busName, setBusName] = useState("");
  const [from, setFrom] = useState({ placeName: "", time: "" });
  const [to, setTo] = useState({ placeName: "", time: "" });
  const [path, setPath] = useState([{ placeName: "", time: "", lat: null, lng: null }]);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  // Prefill for Edit Mode
  useEffect(() => {
    if (isEdit) {
      setBusName(editPost.busName);
      setFrom(editPost.from);
      setTo(editPost.to);
      setPath(
        editPost.path?.length
          ? editPost.path.map((p) => ({ ...p, lat: p.lat || null, lng: p.lng || null }))
          : [{ placeName: "", time: "", lat: null, lng: null }]
      );

      if (editPost.image) {
        setPreview(`http://localhost:3000/${editPost.image}`);
      }
    }
  }, [isEdit, editPost]);

  // Route Stops Handlers
  const handleAddStop = () =>
    setPath([...path, { placeName: "", time: "", lat: null, lng: null }]);

  const handleRemoveStop = (index) =>
    setPath(path.filter((_, i) => i !== index));

  const handleStopChange = (index, field, value) => {
    const newPath = [...path];
    newPath[index][field] = value;
    setPath(newPath);
  };

  // Image preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("busName", busName);
      formData.append("from", JSON.stringify(from));
      formData.append("to", JSON.stringify(to));
      formData.append("path", JSON.stringify(path));
      if (image) formData.append("image", image);

      const token = localStorage.getItem("token");

      if (isEdit) {
        await api.patch(`/bus/${editPost._id}`, formData, {
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
        });
        alert("Bus Post Updated Successfully!");
        localStorage.removeItem("editPost");
      } else {
        await api.post("/bus", formData, {
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
        });
        alert("Bus Post Created Successfully!");
      }

      // Reset
      setBusName("");
      setFrom({ placeName: "", time: "" });
      setTo({ placeName: "", time: "" });
      setPath([{ placeName: "", time: "", lat: null, lng: null }]);
      setImage(null);
      setPreview(null);

      navigate("/DriverDashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-8 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        {isEdit ? "Edit Bus Post" : "Create Bus Post"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Bus Name */}
        <input
          type="text"
          placeholder="Bus Name"
          value={busName}
          onChange={(e) => setBusName(e.target.value)}
          className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* From */}
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="From Place"
            value={from.placeName}
            onChange={(e) => setFrom({ ...from, placeName: e.target.value })}
            className="border p-3 rounded-md flex-1 focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="time"
            value={from.time}
            onChange={(e) => setFrom({ ...from, time: e.target.value })}
            className="border p-3 rounded-md flex-1 focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* To */}
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="To Place"
            value={to.placeName}
            onChange={(e) => setTo({ ...to, placeName: e.target.value })}
            className="border p-3 rounded-md flex-1 focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="time"
            value={to.time}
            onChange={(e) => setTo({ ...to, time: e.target.value })}
            className="border p-3 rounded-md flex-1 focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Route Stops */}
        <div>
          <h3 className="text-lg font-semibold text-blue-600 mb-2">Route Stops</h3>

          {path.map((stop, index) => (
            <div key={index} className="flex gap-4 mb-2 items-center">
              <input
                type="text"
                placeholder={`Stop ${index + 1}`}
                value={stop.placeName}
                onChange={(e) => handleStopChange(index, "placeName", e.target.value)}
                className="border p-2 rounded-md flex-1"
                required
              />
              <input
                type="time"
                value={stop.time}
                onChange={(e) => handleStopChange(index, "time", e.target.value)}
                className="border p-2 rounded-md flex-1"
                required
              />
              {path.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveStop(index)}
                  className="bg-red-500 text-white px-3 py-2 rounded-md"
                >
                  <FaTrash />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={handleAddStop}
            className="bg-green-500 text-white px-4 py-2 rounded-md flex items-center gap-2 mt-2"
          >
            <FaPlus /> Add Stop
          </button>
        </div>

        {/* Leaflet Map */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-blue-600 mb-2">Select Stop Location on Map</h3>
          <MapContainer
            center={[27.7172, 85.3240]} // Kathmandu default
            zoom={12}
            style={{ height: "300px", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {path.map((stop, idx) =>
              stop.lat && stop.lng ? (
                <Marker key={idx} position={[stop.lat, stop.lng]} icon={busStopIcon}>
                  <Popup>
                    Stop {idx + 1}: {stop.placeName || "Unnamed"}
                  </Popup>
                </Marker>
              ) : null
            )}

            <StopSelector path={path} setPath={setPath} />
          </MapContainer>
          <p className="text-gray-500 mt-1 text-sm">
            Click on the map to set latitude & longitude for the last stop
          </p>
        </div>

        {/* Image */}
        <div>
          <label className="font-semibold">Bus Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="border p-2 rounded-md w-full"
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-3 w-56 h-36 object-cover rounded-md shadow"
            />
          )}
        </div>

        {/* Submit */}
        <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-md font-semibold">
          {isEdit ? "Update Post" : "Create Post"}
        </button>
      </form>
    </div>
  );
};

export default CreatePostForm;
