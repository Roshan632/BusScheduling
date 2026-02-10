

import { Link } from "react-router-dom";
import { FaBus } from "react-icons/fa";

const BusList = ({ buses }) => {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {buses.map(bus => (
        <div
          key={bus._id}
          className="bg-white rounded-xl shadow hover:shadow-xl transition"
        >
          <img
            src={`http://localhost:3000/uploads/${bus.image}`}
            className="h-40 w-full object-cover rounded-t-xl"
          />

          <div className="p-4">
            <h2 className="font-semibold text-lg">{bus.busName}</h2>
            <p className="text-sm text-gray-500">
              {bus.from?.placeName} → {bus.to?.placeName}
            </p>

            <Link
              to={`/bus/${bus._id}`}
              className="mt-3 inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              <FaBus /> View Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BusList;
