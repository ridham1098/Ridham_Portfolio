import React, { useEffect, useState } from 'react'
import { FiMenu, FiX } from "react-icons/fi"
import { FaGithub, FaLinkedin } from "react-icons/fa"


function Navbar() {

  const [activeSection, setActiveSection] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // check scroll and change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      if(window.scrollY>50){
        setIsOpen(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  })

  // smooth scroll function
  const handleMenuIconClick = (sectionId) => {
    setActiveSection(sectionId)
    setIsOpen(false)
  }

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Work" },
    { id: "education", label: "Education" },
  ]

  return (
    // opacity-50 backdrop-blur-md shadow-md 
    <nav className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:[20vw] ${isScrolled ? "bg-[#050414] " : "bg-[#050414]  "}`}>

      {/* logo */}
      <div className='text-white py-5 flex justify-between items-center'>
        <div className='text-lg font-semibold cursor-pointer'>
          <span className='text-[#8245ec]'>&lt;</span>
          <span className='text-white'><a href="#about">Ridham</a></span>
          <span className='text-[#8245ec]'>/</span>
          <span className='text-[#8245ec]'>&gt;</span>
        </div>

        {/* desktop menu items */}

        <ul className='hidden md:flex space-x-8 text-gray-300 '>
          {menuItems.map((item) => (
            <li key={item.id} className={`cursor-pointer hover:text-[#8245ec] ${activeSection === item.id ? "text-[#9245ec]" : "text-gray-300"}`}>
              <button className='cursor-pointer' onClick={() => handleMenuIconClick(item.id)}>
                <a href={`#${item.id}`}> {item.label}</a>
              </button>
            </li>
          ))}
        </ul>

        {/* social media icons */}
        <div className='hidden md:flex space-x-4'>
          <a href="https://github.com/ridham1098" target='_blank' rel='noopener noreferrer' className='text-gray-300 hover:text-[#8245ec]'>
            <FaGithub size={24}></FaGithub>
          </a>
          <a href="https://www.linkedin.com/in/ridhamkoundal/" target='_blank' rel='noopener noreferrer' className='text-gray-300 hover:text-[#8245ec]'>
            <FaLinkedin size={24}></FaLinkedin>
          </a>
        </div>

        {/* mobile menu icons */}
        <div className='md:hidden'>
          {isOpen ? <FiX className='text-3xl text-[#8245ec] cursor-pointer' onClick={() => setIsOpen(false)}></FiX> : <FiMenu className='text-3xl text-[#8245ec] cursor-pointer' onClick={() => setIsOpen(true)}></FiMenu>}
        </div>

        {/* mobile menu items */}
        {isOpen &&
          <div className='absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] bg-opacity-50 backdrop-filter backdrop-blur-lg z-50 rounded-lg shadow-lg md:hidden'>
            <ul className='flex flex-col items-center space-y-4 py-4 text-gray-300'>
              {menuItems.map((item) => (
                <li key={item.id} className={`cursor-pointer hover:text-white ${activeSection === item.id ? "text-[#8245ec]" : ""}`}>
                  <button className='cursor-pointer' onClick={() => handleMenuIconClick(item.id)}> <a href={`#${item.id}`}> {item.label}</a></button>
                </li>
              ))}
              <div className='flex space-x-4'>
                <div className='flex space-x-4'>
                  <a href="https://github.com/ridham1098" target='_blank' rel='noopener noreferrer' className='text-gray-300 hover:text-white'>
                    <FaGithub size={24}></FaGithub>
                  </a>
                  <a href="https://www.linkedin.com/in/ridhamkoundal/" target='_blank' rel='noopener noreferrer' className='text-gray-300 hover:text-white'>
                    <FaLinkedin size={24}></FaLinkedin>
                  </a>
                </div>
              </div>
            </ul>
          </div>
        }
      </div>
    </nav>
  )
}

export default Navbar