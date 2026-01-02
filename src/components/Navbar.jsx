import React from 'react'

const Navbar = () => {
  return (
    <nav className=" bg-white py-4 px-6 shadow-sm">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
            <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
          </svg>
          <span className="ml-2 text-xl font-semibold text-gray-800">logoipsum</span>
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#home" className="text-gray-600 hover:text-primary transition-colors">Home</a>
          <a href="#portfolio" className="text-gray-600 hover:text-primary transition-colors">Portfolio</a>
          <a href="#about" className="text-gray-600 hover:text-primary transition-colors">About me</a>
          <a href="#testimonials" className="text-gray-600 hover:text-primary transition-colors">Testimonials</a>
        </div>
        <button  className="hidden md:block bg-white text-primary border border-primary rounded-md px-6 py-2 hover:bg-primary hover:text-white transition-colors">
         <a href="#contact"> Contact Me</a>
        </button>
        <button className="md:hidden text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  )
}

export default Navbar