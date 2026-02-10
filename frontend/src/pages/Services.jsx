import React, { useEffect, useState } from "react";
import axios from "axios";
import PopularBuses from "../components/PopularBuses";

const Services = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const res = await axios.get("http://localhost:3000/bus");
        setBuses(res.data?.data || []);
      } catch (err) {
        console.error("Failed to fetch services", err);
        setBuses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBuses();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading services...</div>;
  }

  return <PopularBuses buses={buses} />;
};

export default Services;
