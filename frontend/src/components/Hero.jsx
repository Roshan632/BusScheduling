import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-700 to-indigo-700 text-white h-screen flex items-center justify-center">
      <video
        className="absolute w-full h-full object-cover opacity-40"
        src="/bus-hero.mp4"
        autoPlay
        loop
        muted
      />
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          BusScheduling – Your Smart Bus Travel Companion
        </h1>
        <p className="text-lg md:text-2xl mb-6">
          Search buses, track routes, and travel stress-free.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/search"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-md transition"
          >
            Search Bus
          </Link>
          <Link
            to="/login"
            className="bg-transparent border-2 border-white hover:bg-white hover:text-black px-6 py-3 rounded-md transition font-semibold"
          >
            Login / Signup
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
