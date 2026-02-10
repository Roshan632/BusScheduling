

import { FaRoute } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import React from "react";

const PopularBuses = ({ buses }) => {
  const navigate = useNavigate();

  if (!Array.isArray(buses) || buses.length === 0) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">
            Popular Buses
          </h2>
          <p>No buses available.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
          Popular Buses
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {buses.map((bus) => (
            <div
              key={bus._id}
              className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer"
              onClick={() => navigate(`/bus/${bus._id}`)}
            >
              <img
                src={
                  bus.image
                    ? bus.image.startsWith("http")
                      ? bus.image
                      : `http://localhost:3000/${bus.image.replace(/^\/?/, "")}`
                    : "/bus-default.jpg"
                }
                alt={bus.busName || "Bus"}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{bus.busName || "-"}</h3>
                <p className="text-sm text-gray-500 mb-2">
                  From: {bus.from?.placeName || "-"} - {bus.from?.time || "-"}
                </p>
                <p className="text-sm text-gray-500 mb-2">
                  To: {bus.to?.placeName || "-"} - {bus.to?.time || "-"}
                </p>
                <p className="text-sm text-gray-500 mb-2">
                  Stops: {Array.isArray(bus.path) ? bus.path.length : 0}
                </p>
                <button className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition flex items-center gap-1">
                  <FaRoute /> View Route
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularBuses;
