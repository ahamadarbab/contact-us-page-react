import React from 'react'

function NavBar() {
  return (
    <nav>
        <div className='logo'>
            <img src="/images/logo.png" alt="logo" />
        </div>

        <ul className='navMenu'>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    </nav>
  )
}

export default NavBar