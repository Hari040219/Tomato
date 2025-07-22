import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'

export const Navbar = () => {
  return (
    <div className='navbar'>
        <img src={assets.logo} alt="RationRush" />
        <ul className='navbar-menu'>
            <li>Home</li>
            <li>Menu</li>
            <li>Mobile-App</li>
            <li>Contatc us</li>
        </ul>
        <div className="navbar-right">
            <img src={assets.search_icon} alt="search" />
            <div className="navbar-search-icon">
                <img src={assets.basket_icon} alt="" />
                <div className="dot"></div>
            </div>
            <button>sign in</button>
        </div>
    </div>
  )
}
