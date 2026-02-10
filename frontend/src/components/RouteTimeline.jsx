//this file is for moving the in route path

import { useEffect, useState } from "react";
import { FaBus } from "react-icons/fa";

const RouteTimeline = ({ route }) => {
  const [currentStop, setCurrentStop] = useState(0);

  // Move the bus along the route every 2 seconds
  useEffect(() => {
    if (!route || route.length === 0) return;

    const interval = setInterval(() => {
      setCurrentStop((prev) =>
        prev < route.length - 1 ? prev + 1 : prev
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [route]);

  if (!route || route.length === 0) {
    return <p className="text-gray-500">No route available</p>;
  }

  return (
    <div className="relative border-l-4 border-blue-300 pl-6 mt-6">
      {route.map((stop, index) => {
        const isStart = index === 0;
        const isEnd = index === route.length - 1;
        const isCurrent = index === currentStop;

        // Determine dot color
        let dotColor = "bg-gray-400";
        if (isStart) dotColor = "bg-blue-500 animate-pulse"; // blinking start
        if (isCurrent) dotColor = "bg-yellow-500 animate-pulse"; // moving bus
        if (isEnd && currentStop === index) dotColor = "bg-red-500 animate-pulse"; // reached end

        return (
          <div key={index} className="mb-8 flex items-center gap-4 relative">
            {/* Dot / Bus Icon */}
            <div className="absolute -left-3 flex flex-col items-center">
              {isCurrent ? (
                <FaBus className="text-yellow-500 text-xl animate-bounce" />
              ) : (
                <div className={`w-3 h-3 rounded-full ${dotColor}`} />
              )}
              {/* Progress line below dot */}
              {index < route.length - 1 && (
                <div className="w-px h-full bg-blue-300 mt-1"></div>
              )}
            </div>

            {/* Stop Info */}
            <div className="bg-white rounded-xl p-4 shadow hover:shadow-lg transition w-full">
              <h4 className="font-semibold text-lg">{stop.placeName || "N/A"}</h4>
              <p className="text-sm text-gray-500">Time: {stop.time || "N/A"}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RouteTimeline;
