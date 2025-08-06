import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">CATEGORIES</h2>
      <ul className="sidebar-list">
        <li>
          <Link to="/see/smartphones" className="sidebar-item">
            Smart Phones
          </Link>
        </li>
        <li>
          <Link to="/see/laptops" className="sidebar-item">
            Laptops
          </Link>
        </li>
        <li>
          <Link to="/see/smartwatches" className="sidebar-item">
            Smart Watches
          </Link>
        </li>
        <li>
          <Link to="/see/audio" className="sidebar-item">
            Audio Variables
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
