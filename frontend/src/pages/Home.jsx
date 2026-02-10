import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import PopularBuses from "../components/PopularBuses";
import HowItWorks from "../components/HowItWorks";

const Home = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const res = await fetch("http://localhost:3000/bus");
        const data = await res.json();

        if (!data?.data) {
          setBuses([]);
          return;
        }

        // Sort buses by average rating (descending)
        const sortedBuses = data.data
          .map((bus) => {
            // Calculate average rating if reviews exist
            const ratings = Array.isArray(bus.reviews) ? bus.reviews : [];
            const avgRating =
              ratings.length > 0
                ? ratings.reduce((acc, r) => acc + (r.rating || 0), 0) / ratings.length
                : 0;
            return { ...bus, avgRating };
          })
          .sort((a, b) => b.avgRating - a.avgRating) // highest rating first
          .slice(0, 3); // only top 3 buses

        setBuses(sortedBuses);
      } catch (err) {
        console.error("Failed to fetch buses", err);
        setBuses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBuses();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading popular buses...</div>;
  }

  return (
    <>
      <Hero />
      <AboutSection />
      <PopularBuses buses={buses} />
      <HowItWorks />
    </>
  );
};

export default Home;


