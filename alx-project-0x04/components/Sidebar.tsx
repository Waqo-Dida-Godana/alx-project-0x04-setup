import React from 'react';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-800 text-white h-full p-4">
      <h2 className="text-xl font-bold mb-4">Sidebar</h2>
      <ul>
        <li className="mb-2">
          <a href="/" className="hover:text-gray-400">Home</a>
        </li>
        <li className="mb-2">
          <a href="/about" className="hover:text-gray-400">About</a>
        </li>
        <li className="mb-2">
          <a href="/services" className="hover:text-gray-400">Services</a>
        </li>
        <li className="mb-2">
          <a href="/contact" className="hover:text-gray-400">Contact</a>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;