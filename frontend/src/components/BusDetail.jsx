import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import L from "leaflet";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaStar } from "react-icons/fa";

// ---------------- LEAFLET ICONS ----------------
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Bus icon
const busIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/61/61231.png",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

const BusDetail = () => {
  const { id } = useParams();
  const [bus, setBus] = useState(null);
  const [route, setRoute] = useState([]);
  const [busPos, setBusPos] = useState(null);
  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const animationRef = useRef(null);
  const routeIndexRef = useRef(0);

  // ---------------- UTILITY: parse time string to timestamp ----------------
  const parseTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    const now = new Date();
    now.setHours(hours, minutes, 0, 0);
    return now.getTime();
  };

  // ---------------- FETCH USER ----------------
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await api.get("/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
      } catch (err) {
        console.error("Fetch user error:", err);
      }
    };
    fetchUser();
  }, []);

  // ---------------- FETCH BUS ----------------
  useEffect(() => {
    const loadBus = async () => {
      try {
        const res = await api.get(`/bus/${id}`);
        const data = res.data.data;
        setBus(data);

        const safeRoute = [
          { ...data.from, time: data.from.time },
          ...(Array.isArray(data.path) ? data.path : []),
          { ...data.to, time: data.to.time },
        ]
          .map((p) => ({
            lat: parseFloat(p?.lat),
            lng: parseFloat(p?.lng),
            placeName: p?.placeName || "Stop",
            time: p?.time || "00:00",
          }))
          .filter((p) => !isNaN(p.lat) && !isNaN(p.lng));

        if (safeRoute.length < 2) {
          toast.error("Location or time data missing in bus post");
          return;
        }

        setRoute(safeRoute);
        setBusPos([safeRoute[0].lat, safeRoute[0].lng]);
      } catch (e) {
        toast.error("Failed to load bus");
      } finally {
        setLoading(false);
      }
    };

    loadBus();
  }, [id]);

  // ---------------- FETCH REVIEWS ----------------
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await api.get(`/bus/${id}/reviews`);
        setReviews(Array.isArray(res.data) ? res.data : res.data.data || []);
      } catch (err) {
        console.error("Fetch reviews error:", err);
      }
    };
    fetchReviews();
  }, [id]);

  // ---------------- SMOOTH BUS MOVEMENT ----------------
  useEffect(() => {
    if (!route.length) return;

    const moveToNextStop = (from, to, duration) => {
      const startTime = Date.now();
      const deltaLat = to.lat - from.lat;
      const deltaLng = to.lng - from.lng;

      const step = () => {
        const now = Date.now();
        const t = Math.min((now - startTime) / duration, 1); // 0 to 1
        setBusPos([from.lat + deltaLat * t, from.lng + deltaLng * t]);

        if (t < 1) {
          animationRef.current = requestAnimationFrame(step);
        } else {
          // Move to next stop
          routeIndexRef.current += 1;
          if (routeIndexRef.current < route.length - 1) {
            const currentStop = route[routeIndexRef.current];
            const nextStop = route[routeIndexRef.current + 1];
            let delay = parseTime(nextStop.time) - Date.now();
            if (delay < 0) delay = 1000;
            setTimeout(() => moveToNextStop(currentStop, nextStop, delay), 100);
          }
        }
      };

      animationRef.current = requestAnimationFrame(step);
    };

    // Start animation
    if (routeIndexRef.current < route.length - 1) {
      const currentStop = route[routeIndexRef.current];
      const nextStop = route[routeIndexRef.current + 1];
      let delay = parseTime(nextStop.time) - Date.now();
      if (delay < 0) delay = 1000;
      moveToNextStop(currentStop, nextStop, delay);
    }

    return () => cancelAnimationFrame(animationRef.current);
  }, [route]);

  // ---------------- ADD REVIEW ----------------
  const handleAddReview = async () => {
    if (!rating || !comment) {
      toast.error("Please add rating and comment");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Not authenticated");

      const res = await api.post(
        `/bus/${id}/review`,
        { rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setReviews([res.data.data, ...reviews]);

      setBus((prev) => ({
        ...prev,
        averageRating: res.data.averageRating,
        reviewCount: res.data.reviewCount,
      }));

      setRating(0);
      setComment("");
      toast.success("Review added!");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed to add review");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!busPos) return <p className="text-center text-red-500">Map unavailable</p>;

  const destinationReached = routeIndexRef.current >= route.length - 1;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <ToastContainer />

      {/* BUS INFO */}
      <div className="bg-white shadow rounded-xl flex flex-col md:flex-row">
        <img
          src={`http://localhost:3000/${bus.image}`}
          alt={bus.busName}
          className="w-full md:w-1/2 h-64 object-cover"
        />
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-700">{bus.busName}</h1>
          <p><b>From:</b> {bus.from.placeName}</p>
          <p><b>To:</b> {bus.to.placeName}</p>
          <p className="text-green-600 font-semibold">
            Current Stop: {destinationReached ? "Destination reached" : route[routeIndexRef.current]?.placeName || "Starting"}
          </p>
          <p className="mt-2">
            ⭐ Average Rating: {bus.averageRating || 0} ({bus.reviewCount || 0} reviews)
          </p>
        </div>
      </div>

      {/* MAP */}
      <div className="bg-white p-4 rounded-xl shadow">
        <MapContainer center={busPos} zoom={13} style={{ height: "400px", width: "100%" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Polyline positions={route.map((p) => [p.lat, p.lng])} />
          {route.map((p, i) => (
            <Marker key={i} position={[p.lat, p.lng]}>
              <Popup>{p.placeName} ({p.time})</Popup>
            </Marker>
          ))}
          <Marker position={busPos} icon={busIcon}>
            <Popup>{destinationReached ? "Bus reached destination" : "Bus moving..."}</Popup>
          </Marker>
        </MapContainer>
      </div>

      {/* REVIEWS */}
      <div className="bg-white p-4 rounded-xl shadow space-y-4">
        <h2 className="text-xl font-bold">Reviews</h2>

        {/* REVIEW FORM */}
        {user && bus.driver?._id !== user._id && (
          <div className="border p-4 rounded space-y-2">
            <div className="flex items-center">
              {[1,2,3,4,5].map((star) => (
                <FaStar
                  key={star}
                  size={20}
                  className={`cursor-pointer ${star <= rating ? "text-yellow-400" : "text-gray-300"}`}
                  onClick={() => setRating(star)}
                />
              ))}
            </div>
            <textarea
              className="w-full border p-2 rounded"
              rows={3}
              placeholder="Write your review..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button
              onClick={handleAddReview}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Submit Review
            </button>
          </div>
        )}

        {/* EXISTING REVIEWS */}
        {reviews.length ? (
          reviews.map((r) => (
            <div key={r._id} className="border p-2 rounded">
              <p className="font-semibold">{r.user_id?.userName || "User"}</p>
              <p className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} size={15} className={i < r.rating ? "text-yellow-400" : "text-gray-300"} />
                ))}
              </p>
              <p>{r.comment}</p>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>
    </div>
  );
};

export default BusDetail;
