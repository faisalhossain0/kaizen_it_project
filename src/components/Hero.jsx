import React from 'react'
import Image from "../assets/faisal.png"

const Hero = () => {
  return (
    <section className="bg-[#F5FCFF] py-16 md:py-24">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <p className="text-gray-700 mb-2">Hey, I am Faisal</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            I create <span className="text-primary">product design</span> <br />
            and brand experience
          </h1>
          <p className="text-gray-600 mb-8 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Suspendisse varius enim in eros elementum tristique.
          </p>
          <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-opacity-90 transition-colors">
            Get In Touch
          </button>
        </div>
        <div className="md:w-1/2 relative">
          <div className=" rounded-3xl overflow-hidden relative">
            <img 
              src={Image} 
              alt="Faisal - Product Designer" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute top-4 right-4 text-primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" />
            </svg>
          </div>
          <div className="absolute bottom-4 left-4 text-primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero