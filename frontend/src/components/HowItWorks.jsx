import { FaEdit, FaSearch, FaMapMarkedAlt } from "react-icons/fa";

const HowItWorks = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-800">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaEdit className="text-blue-600 text-4xl mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Step 1: Driver Creates Post</h3>
            <p className="text-gray-500 text-sm">
              Drivers add bus schedules with source, destination, stops, and timings.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaSearch className="text-green-600 text-4xl mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Step 2: User Searches Buses</h3>
            <p className="text-gray-500 text-sm">
              Users search by source and destination to find matching buses.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaMapMarkedAlt className="text-yellow-500 text-4xl mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Step 3: Track Bus Route</h3>
            <p className="text-gray-500 text-sm">
              Users can see the bus moving along its route in real time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
