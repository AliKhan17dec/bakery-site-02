"use client"

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { FaInstagram, FaLinkedinIn, FaFacebook } from 'react-icons/fa';

const HomeSection = () => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        // Trigger animation after component mounts
        setAnimate(true);
    }, []);

    return (
        <div className="relative bg-[#fbe7e7] min-h-screen overflow-hidden">
            {/* Main content container */}
            <div className="container mx-auto px-4 py-16 md:py-20 flex flex-col md:flex-row items-center gap-8">
                
                {/* Left side - Text content */}
                <div
                    className={`md:w-1/2 space-y-6 transform transition-all duration-1000 ease-out ${
                        animate ? 'animate-slideFromLeft' : 'opacity-0 -translate-x-20'
                    }`}
                >
                    <h1 className="text-4xl md:text-6xl font-bold text-[#6e2c91] leading-tight font-sans">
                        Sweet moments, freshly baked with love
                    </h1>
                    <p className="text-gray-600 text-md md:text-base font-sans">
                        Customized cakes, treats and every thing sweet for all your special moments.
                    </p>
                    <button className="bg-[#6e2c91] hover:bg-transparent border-2 border-[#6e2c91] hover:text-[#6e2c91] text-white font-medium py-2 px-4 rounded-md transition-colors duration-300">
                        Shop Now
                    </button>
                    <div className="flex space-x-4 mt-4">
                        <a href="#" className="text-gray-500 hover:text-white ">
                            <FaFacebook className="w-6 h-6" />
                        </a>
                        <a href="#" className="text-gray-500 hover:text-purple-600 ">
                            <FaLinkedinIn className="w-6 h-6" />
                        </a>
                        <a href="#" className="text-gray-500 hover:text-purple-600">
                            <FaInstagram className="w-6 h-6" />
                        </a>
                    </div>
                </div>

                {/* Right side - Donut image */}
                <div
                    className={`md:w-1/2 flex justify-center relative transform transition-all duration-1000 ease-out ${
                        animate ? 'animate-slideFromHigherTop' : 'opacity-0 -translate-y-40'
                    }`}
                >
                    <Image
                        src="/1760890011-removebg-preview.png"
                        alt="Assorted donuts"
                        width={700}
                        height={700}
                        className="max-w-full h-auto"
                    />
                </div>
            </div>

            {/* Wave SVG at the bottom */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-auto">
                    <path
                        fill="white"
                        fillOpacity="1"
                        d="M0,128L48,144C96,160,192,192,288,186.7C384,181,480,139,576,133.3C672,128,768,160,864,186.7C960,213,1056,235,1152,213.3C1248,192,1344,128,1392,96L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                    ></path>
                </svg>
            </div>
        </div>
    );
};

export default HomeSection;
