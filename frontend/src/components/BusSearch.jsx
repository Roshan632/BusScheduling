
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BusSearch = () => {
  const [services, setServices] = useState([]); // All bus posts
  const [filteredServices, setFilteredServices] = useState([]); // Search results
  const [searchPlace, setSearchPlace] = useState("");
  const [searchTime, setSearchTime] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get("/bus"); // fetch all bus posts
        // Ensure services is always an array
        setServices(Array.isArray(res.data) ? res.data : res.data.data || []);
      } catch (err) {
        toast.error("Failed to fetch buses");
        console.error(err);
      }
    };
    fetchServices();
  }, []);

  // Convert HH:MM to minutes
  const timeToMinutes = (time) => {
    if (!time) return 0;
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
  };

  const handleSearch = () => {
    if (!searchPlace && !searchTime) {
      toast.error("Please enter a place or time");
      return;
    }

    const result = [];

    // Linear search algorithm
    for (let i = 0; i < services.length; i++) {
      const bus = services[i];

      // All places: from, to, stops
      const places = [
        bus.from?.placeName,
        bus.to?.placeName,
        ...(Array.isArray(bus.path) ? bus.path.map((p) => p.placeName) : []),
      ].map((p) => p?.toLowerCase());

      // Place matching
      const placeMatch = searchPlace
        ? places.some((p) => p.includes(searchPlace.toLowerCase()))
        : true;

      // Time matching: check if searchTime lies between from.time and to.time
      const timeMatch = searchTime
        ? (() => {
            const userTime = timeToMinutes(searchTime);
            const startTime = timeToMinutes(bus.from?.time);
            const endTime = timeToMinutes(bus.to?.time);
            return userTime >= startTime && userTime <= endTime;
          })()
        : true;

      // If either matches (as per your requirement)
      if (placeMatch && timeMatch) {
        result.push(bus);
      }
    }

    setFilteredServices(result);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <ToastContainer />
      <h1 className="text-3xl font-bold text-blue-700">Search Buses</h1>

      {/* Search form */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <input
          type="text"
          placeholder="Enter source, destination, or stop"
          value={searchPlace}
          onChange={(e) => setSearchPlace(e.target.value)}
          className="border p-2 rounded w-full md:w-1/2"
        />
        <input
          type="time"
          value={searchTime}
          onChange={(e) => setSearchTime(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {/* Search results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {filteredServices.length > 0 ? (
          filteredServices.map((bus) => (
            <div
              key={bus._id}
              className="border p-4 rounded hover:shadow-lg cursor-pointer transition duration-200"
              onClick={() => navigate(`/bus/${bus._id}`)}
            >
              <img
                src={`http://localhost:3000/${bus.image}`}
                alt={bus.busName}
                className="w-full h-48 object-cover rounded"
              />
              <h2 className="text-xl font-bold mt-2">{bus.busName}</h2>
              <p>
                <b>From:</b> {bus.from?.placeName} <b>To:</b> {bus.to?.placeName}
              </p>
              <p>
                <b>Start Time:</b> {bus.from?.time} <b>End Time:</b> {bus.to?.time}
              </p>
              <p className="mt-1">
                ⭐ {bus.averageRating || 0} ({bus.reviewCount || 0} reviews)
              </p>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 mt-4">
            No buses found for your search.
          </p>
        )}
      </div>
    </div>
  );
};

export default BusSearch;
