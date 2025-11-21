import React from "react";
import "./Hero.css";
import LocationCard from "./LocationCard";

const Hero = () => {
  return (
    <section
      className="
        bg-gradient-to-br from-white via-blue-50 to-primary/10
        px-8 py-16 mt-[120px]
        grid grid-cols-1 md:grid-cols-2 gap-10 items-center
        overflow-hidden
      "
    >
      {/* Left Side */}
      <div
        className="
          opacity-0 animate-[fadeInSlideLeft_1s_ease-out_forwards]
        "
      >
        <h1 className="text-4xl md:text-5xl font-bold leading-snug text-black">
          Professional
          <span className="text-[#DB8820]"> Car Care</span> <br />
          At Your Doorstep
        </h1>

        <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mt-4">
          Experience premium car cleaning services delivered to your location.
          <span className="font-semibold text-primary">
            {" "}
            Book in 60 seconds{" "}
          </span>
          and watch your car transform!
        </p>

        <div className="mt-8">
          <LocationCard />
        </div>
      </div>

      {/* Right Side Image */}
      <div
        className="
          flex justify-center
          opacity-0 animate-[fadeInSlideRight_1s_ease-out_forwards]
        "
      >
        <img
          src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=700&fit=crop"
          alt="car cleaning"
          className=" h-150
            rounded-2xl shadow-[0_0_25px_#DB8820]
            transition-all duration-500
            hover:scale-105 hover:shadow-[0_0_40px_#DB8820]
          "
        />
      </div>
    </section>
  );
};

export default Hero;
