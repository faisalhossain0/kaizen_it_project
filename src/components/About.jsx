import React from 'react'
import  Image  from '../assets/about.png'

const About = () => {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 relative">
            <div className="relative">
              <div className="bg-primary rounded-bl-[100px] absolute -z-10 w-full h-full -top-6 -left-6"></div>
              <img 
                src={Image} 
                alt="John - Product Designer" 
                className="w-full h-auto object-cover rounded-tr-[100px] z-10"
              />
            </div>
          </div>
          <div className="md:w-1/2 md:pl-12">
            <p className="text-gray-700 mb-2">About</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
            <div className="text-gray-600 space-y-4">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce varius
                faucibus massa sollicitudin amet augue. Nibh metus a semper purus mauris
                duis. Lorem eu neque, tristique quis duis. Nibh scelerisque ac adipiscing
                velit non nulla in amet pellentesque.
              </p>
              <p>
                Sit turpis pretium eget maecenas. Vestibulum dolor mattis consectetur eget
                commodo vitae. Amet pellentesque sit pulvinar lorem mi a, euismod risus r.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About