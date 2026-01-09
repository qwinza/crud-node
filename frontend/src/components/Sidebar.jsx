import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Tag, Truck, Package } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <Package size={28} />
        <span>Inventory.io</span>
      </div>
      <NavLink to="/categories" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        <Tag size={20} />
        Categories
      </NavLink>
      <NavLink to="/suppliers" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        <Truck size={20} />
        Suppliers
      </NavLink>
      <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        <Package size={20} />
        Products
      </NavLink>
    </div>
  );
};

export default Sidebar;
