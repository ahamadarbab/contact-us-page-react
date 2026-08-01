import React from 'react'
import styles from './NavBar.module.css'

function NavBar() {

  return (
    <nav className={`${styles.navBar} container`}>
        <div className='logo'>
            <img src="/images/logo.png" alt="logo" />
        </div>

        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    </nav>
  )
}

export default NavBar