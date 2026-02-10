import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api.jsx"; // your axios instance
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

const AdminDashboard = () => {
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

  // ---------------- LOGOUT ----------------
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ---------------- FETCH POSTS ----------------
 useEffect(() => {
  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/bus", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Make sure we get an array
      const buses = Array.isArray(res.data) ? res.data : res.data?.data || [];
      setPosts(buses);
    } catch (err) {
      console.error("Fetch all posts err", err);
      showMessage("Failed to load posts", "error");
    } finally {
      setLoading(false);
    }
  };

  fetchPosts();
}, []);


  // ---------------- ACTIONS ----------------
  const handleView = (id) => navigate(`/bus/${id}`);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const token = localStorage.getItem("token");
      await api.delete(`/bus/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts((prev) => prev.filter((p) => p._id !== id));
      showMessage("Bus post deleted successfully");
    } catch (err) {
      console.error("Delete post err", err);
      showMessage("Delete failed", "error");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        Loading posts...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* -------- Top Navbar -------- */}
      <div className="flex justify-between items-center p-4 bg-blue-600 text-white">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* -------- Message -------- */}
      {message && (
        <div
          className={`m-4 p-3 rounded-lg text-white ${
            messageType === "error" ? "bg-red-500" : "bg-green-500"
          }`}
        >
          {message}
        </div>
      )}

      {/* -------- Posts Table -------- */}
      <div className="p-4 overflow-auto">
        {posts.length === 0 ? (
          <p>No posts created yet.</p>
        ) : (
          <table className="w-full table-auto border border-gray-300 rounded-lg">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-2 border">Bus Name</th>
                <th className="px-4 py-2 border">From → To</th>
                <th className="px-4 py-2 border">Driver</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((bus) => (
                <tr key={bus._id} className="text-center border-b border-gray-300">
                  <td className="px-4 py-2">{bus.busName}</td>
                  <td className="px-4 py-2">
                    {bus.from?.placeName} → {bus.to?.placeName}
                  </td>
                  <td className="px-4 py-2">{bus.driver?.userName || "-"}</td>
                  <td className="px-4 py-2 flex justify-center gap-2">
                    <button
                      onClick={() => handleView(bus._id)}
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      <FaEye />
                    </button>
                   
                    <button
                      onClick={() => handleDelete(bus._id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
