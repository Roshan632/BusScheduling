import { FaBus, FaUsers, FaClock } from "react-icons/fa";

const AboutSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
          About BusScheduling
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          BusScheduling helps drivers share their bus schedules while enabling
          passengers to search buses by source and destination and track their
          route in real time. Travel planning made simple and efficient.
        </p>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaBus className="text-blue-600 text-4xl mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Real-time Bus Tracking</h3>
            <p className="text-gray-500 text-sm">
              See your bus moving from source to destination in real time.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaUsers className="text-green-600 text-4xl mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Driver & User Interaction</h3>
            <p className="text-gray-500 text-sm">
              Drivers can post schedules while users can search and select buses.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaClock className="text-yellow-500 text-4xl mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Time Efficient</h3>
            <p className="text-gray-500 text-sm">
              Plan your travel easily with accurate bus schedules and stops.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
