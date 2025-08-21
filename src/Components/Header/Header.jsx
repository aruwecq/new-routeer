import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <>
  <div className='aaa'>

      <div className="free">
        Free shipping over 100€ order
      </div>

      <header>
    <h1>compani</h1>
        <ul>
          <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/info">info</Link>
        <Link to="/service">Service</Link>
      </nav>
        </ul>

        <div>
          <img src="https://w7.pngwing.com/pngs/657/182/png-transparent-computer-icons-icon-design-al-kursi-text-share-icon-technology.png" alt="Search" />
          <img src="https://grizly.club/uploads/posts/2022-12/1670861102_grizly-club-p-adres-ikonka-png-1.png" alt="User" />

          <div className="gem">
            <img src="https://grizly.club/uploads/posts/2022-12/1670985842_grizly-club-p-ikonka-otzivi-png-1.png" alt="Cart" />
            <div>4</div>
          </div>

          <h6 className="HR6"></h6>
        </div>
      </header>
      </div>
    </>
  );
}

export default Header;
