import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api.jsx";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaPlus, FaMinus, FaBus } from "react-icons/fa";
import React from "react";
import axios from "axios";

const EditBus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [formData, setFormData] = useState({
    busName: "",
    from: { placeName: "", time: "" },
    to: { placeName: "", time: "" },
    path: [],
    image: null,
  });

  // Fetch bus details
  useEffect(() => {
    const fetchBus = async () => {
      try {
        const res = await api.get(`/bus/${id}`);
        const data = res.data.data || res.data;
        setBus(data);
        setFormData({
          busName: data.busName,
          from: data.from,
          to: data.to,
          path: data.path.length > 0 ? data.path : [{ placeName: "", time: "" }],
          image: null,
        });
        setImagePreview(data.image ? `http://localhost:3000/${data.image}` : "");
      } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || "Failed to load bus");
      } finally {
        setLoading(false);
      }
    };
    fetchBus();
  }, [id]);

  const handleInputChange = (e, field, index = null) => {
    if (field === "from" || field === "to") {
      setFormData({
        ...formData,
        [field]: { ...formData[field], [e.target.name]: e.target.value },
      });
    } else if (field === "path") {
      const newPath = [...formData.path];
      newPath[index][e.target.name] = e.target.value;
      setFormData({ ...formData, path: newPath });
    } else {
      setFormData({ ...formData, [field]: e.target.value });
    }
  };

  const addStop = () => {
    setFormData({ ...formData, path: [...formData.path, { placeName: "", time: "" }] });
  };

  const removeStop = (index) => {
    const newPath = formData.path.filter((_, i) => i !== index);
    setFormData({ ...formData, path: newPath });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
    setImagePreview(URL.createObjectURL(e.target.files[0]));
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");
    const data = new FormData();

    data.append("busName", formData.busName);
    data.append("from", JSON.stringify(formData.from));
    data.append("to", JSON.stringify(formData.to));

    // 🚨 CLEAN EMPTY PATHS
    const cleanedPath = formData.path.filter(
      p => p.placeName.trim() && p.time !== ""
    );
    data.append("path", JSON.stringify(cleanedPath));

    if (formData.image instanceof File) {
      data.append("image", formData.image);
    }

    await api.patch(`/bus/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    toast.success("Bus updated successfully");
    navigate("/driver/edit-bus/:id"); // 🔥 force refresh

  } catch (err) {
    console.error(err);
    toast.error(err.response?.data?.message || "Update failed");
  }
};


  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!bus) return <p className="text-center mt-10 text-red-500">Bus not found</p>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-amber-100 via-blue-50 to-amber-200 p-6">
      <ToastContainer />
      <h1 className="text-4xl font-bold text-blue-700 mb-6 text-center">Edit Bus Post</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-xl space-y-6"
      >
        {/* Bus Name */}
        <div>
          <label className="font-semibold">Bus Name</label>
          <input
            type="text"
            name="busName"
            value={formData.busName}
            onChange={handleInputChange}
            className="border w-full p-3 rounded-lg mt-1 focus:ring-2 focus:ring-amber-500"
            required
          />
        </div>

        {/* From & To */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">From Place</label>
            <input
              type="text"
              name="placeName"
              value={formData.from.placeName}
              onChange={(e) => handleInputChange(e, "from")}
              className="border w-full p-3 rounded-lg mt-1 focus:ring-2 focus:ring-amber-500"
              required
            />
            <input
              type="time"
              name="time"
              value={formData.from.time}
              onChange={(e) => handleInputChange(e, "from")}
              className="border w-full p-3 rounded-lg mt-1 focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>

          <div>
            <label className="font-semibold">To Place</label>
            <input
              type="text"
              name="placeName"
              value={formData.to.placeName}
              onChange={(e) => handleInputChange(e, "to")}
              className="border w-full p-3 rounded-lg mt-1 focus:ring-2 focus:ring-amber-500"
              required
            />
            <input
              type="time"
              name="time"
              value={formData.to.time}
              onChange={(e) => handleInputChange(e, "to")}
              className="border w-full p-3 rounded-lg mt-1 focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
        </div>

        {/* Stops */}
        <div>
          <label className="font-semibold">Stops</label>
          {formData.path.map((stop, idx) => (
            <div key={idx} className="flex gap-2 mb-2 items-center">
              <input
                type="text"
                name="placeName"
                value={stop.placeName}
                onChange={(e) => handleInputChange(e, "path", idx)}
                className="border p-2 rounded w-1/2 focus:ring-2 focus:ring-amber-500"
                placeholder="Stop Name"
              />
              <input
                type="time"
                name="time"
                value={stop.time}
                onChange={(e) => handleInputChange(e, "path", idx)}
                className="border p-2 rounded w-1/2 focus:ring-2 focus:ring-amber-500"
              />
              {idx > 0 && (
                <button
                  type="button"
                  onClick={() => removeStop(idx)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaMinus />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addStop}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mt-2"
          >
            <FaPlus /> Add Stop
          </button>
        </div>

        {/* Image */}
        <div>
          <label className="font-semibold">Bus Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="border w-full p-2 rounded mt-1"
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Bus"
              className="mt-2 w-full md:w-1/2 h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition-transform"
            />
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white p-3 rounded-xl font-bold transition-transform transform hover:scale-105"
        >
          {submitting ? "Updating..." : "Update Bus"}
        </button>
      </form>
    </div>
  );
};

export default EditBus;
