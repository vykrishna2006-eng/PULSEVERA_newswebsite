import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="font-display font-black text-3xl bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              PULSEVERA
            </span>
            <p className="mt-3 text-sm text-gray-400 max-w-xs">
              Your AI-powered news platform. Get the latest breaking news, trending stories, and in-depth analysis from across India and the world.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              {['Sports', 'Politics', 'Business', 'Technology', 'Entertainment', 'Health'].map(c => (
                <li key={c}>
                  <Link to={`/category/${c.toLowerCase()}`} className="hover:text-primary-400 transition-colors">{c}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
              <li><Link to="/bookmarks" className="hover:text-primary-400 transition-colors">Bookmarks</Link></li>
              <li><Link to="/profile" className="hover:text-primary-400 transition-colors">Profile</Link></li>
              <li><Link to="/login" className="hover:text-primary-400 transition-colors">Login</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">© 2026 PULSEVERA. All rights reserved.</p>
          <p className="text-xs text-gray-500">Powered by NewsAPI • Built with React & Node.js</p>
        </div>
      </div>
    </footer>
  );
}
