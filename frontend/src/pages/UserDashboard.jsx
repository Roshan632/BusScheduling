import { useState, useEffect } from "react";
import BusSearch from "../components/BusSearch";
import BusList from "../components/BusList";
import api from "../api/api";

const UserDashboard = () => {
  const [buses, setBuses] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  // fetch all buses on load
  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const res = await api.get("/bus");
        setBuses(res.data.data);
      } catch (err) {
        console.error(err);
        alert("Error fetching buses");
      }
    };
    fetchBuses();
  }, []);

  // handle search results from BusSearch
  const handleSearch = (results) => {
    setSearchResults(results);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center py-6 text-blue-700">User Dashboard</h1>
      
      <BusSearch onSearch={handleSearch} />

      <div className="max-w-6xl mx-auto mt-6">
        {searchResults.length > 0 ? (
          <BusList buses={searchResults} />
        ) : (
          <p className="text-center text-gray-500">Search buses to see results</p>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
