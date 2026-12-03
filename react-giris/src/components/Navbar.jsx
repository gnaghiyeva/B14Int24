import React from 'react'
import navCSS from '../styles/components/navbar.module.css'

const Navbar = () => {
  return (
    <nav className={navCSS.navbar_container}>
      <div>
        <h1>Start Bootsrap</h1>
      </div>
      <div>
        <ul className={navCSS.list}>
            <li>
                <a href="#" className={navCSS.list_item_link}>About</a>
            </li>
             <li>
                <a href="#" className={navCSS.list_item_link}>Service</a>
            </li>
             <li>
                <a href="#" className={navCSS.list_item_link}>Contact</a>
            </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
