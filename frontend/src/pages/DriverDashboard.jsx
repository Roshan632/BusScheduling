// This down one for leaflet map integration funct

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api.jsx"; // Make sure api.js has baseURL pointing to backend
import { FaEdit, FaTrash, FaBus } from "react-icons/fa";

const DriverDashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("success");

  const navigate = useNavigate();

  const showMessage = (msg, type = "success") => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(null), 3000);
  };

  // Fetch driver's buses
  useEffect(() => {
    const fetchMyPosts = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/my-buses", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(res.data.data || []);
      } catch (err) {
        console.error("Fetch my buses err", err);
        showMessage("Failed to load posts", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchMyPosts();
  }, []);

  const handleEdit = (id) => navigate(`/driver/edit-bus/${id}`);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/bus/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts((prev) => prev.filter((p) => p._id !== id));
      showMessage("Bus post deleted successfully");
    } catch (err) {
      console.error(err);
      showMessage("Delete failed", "error");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-indigo-900 text-white">
        Loading your posts...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <FaBus className="text-yellow-400" /> Driver Dashboard
        </h1>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg text-white shadow-lg
              ${messageType === "error" ? "bg-red-500/90" : "bg-green-500/90"}`}
          >
            {message}
          </div>
        )}

        {posts.length === 0 ? (
          <p className="text-gray-300 text-center text-lg">
            No bus posts created yet.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((bus) => (
              <div
                key={bus._id}
                className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl overflow-hidden
                           hover:scale-[1.02] hover:shadow-2xl transition-all duration-300"
              >
                <img
                  src={
                    bus.image?.startsWith("http")
                      ? bus.image
                      : `http://localhost:3000/${bus.image}`
                  }
                  alt={bus.busName}
                  className="h-44 w-full object-cover"
                />

                <div className="p-5 text-white">
                  <h2 className="text-xl font-semibold">{bus.busName}</h2>

                  <p className="text-gray-300 mt-1">
                    {bus.from.placeName} → {bus.to.placeName}
                  </p>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => handleEdit(bus._id)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg
                                 bg-gradient-to-r from-yellow-400 to-orange-500
                                 hover:from-yellow-500 hover:to-orange-600
                                 text-black font-medium"
                    >
                      <FaEdit /> Edit
                    </button>

                    <button
                      onClick={() => handleDelete(bus._id)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg
                                 bg-gradient-to-r from-red-500 to-pink-600
                                 hover:from-red-600 hover:to-pink-700
                                 text-white"
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DriverDashboard;
