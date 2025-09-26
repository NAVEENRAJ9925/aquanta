import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Droplets, Map, BarChart3, Layout, Menu, X, AlertTriangle, FileText, Bell } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Layout },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { path: '/map', label: 'Live Map', icon: Map },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/alerts', label: 'Alerts', icon: AlertTriangle },
    { path: '/reports', label: 'Reports', icon: FileText },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.8, 0.25, 1] }}
        className="max-w-7xl mx-auto"
      >
        <div className="glass-ultra rounded-3xl px-8 py-5 shadow-2xl border-2 border-cyan-500/20">
          <div className="flex items-center justify-between">
            {/* Premium Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <motion.div
                whileHover={{ scale: 1.15, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700 rounded-2xl shadow-lg"
              >
                <Droplets className="w-7 h-7 text-white" />
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(6, 182, 212, 0.5)',
                      '0 0 30px rgba(59, 130, 246, 0.7)',
                      '0 0 20px rgba(6, 182, 212, 0.5)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <div>
                <motion.h1 
                  className="text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
                >
                  AquaWatch India
                </motion.h1>
                <p className="text-sm text-cyan-200 font-medium">Groundwater Intelligence</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path}>
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      whileHover={{ 
                        scale: 1.08, 
                        y: -2,
                        boxShadow: '0 10px 25px rgba(6, 182, 212, 0.3)'
                      }}
                      whileTap={{ scale: 0.95 }}
                      className={`premium-hover flex items-center space-x-3 px-5 py-3 rounded-xl transition-all duration-300 ${
                        isActive
                          ? 'glass-ultra border border-cyan-400/50 text-cyan-300 shadow-lg shadow-cyan-500/25'
                          : 'text-gray-300 hover:text-cyan-200 hover:glass-morphism'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </motion.div>
                  </Link>
                );
              })}
              
              {/* Notification Bell */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-3 text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <Bell className="w-6 h-6" />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                  animate={{
                    scale: [1, 1.3, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="lg:hidden p-3 text-gray-300 hover:text-cyan-300 rounded-xl glass-morphism"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          <motion.div
            initial={false}
            animate={{
              opacity: isOpen ? 1 : 0,
              height: isOpen ? 'auto' : 0,
              y: isOpen ? 0 : -20,
            }}
            transition={{ duration: 0.3, ease: [0.25, 0.8, 0.25, 1] }}
            className="lg:hidden mt-6 pt-6 border-t border-gray-700/50 overflow-hidden"
          >
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ 
                      opacity: isOpen ? 1 : 0, 
                      x: isOpen ? 0 : -20 
                    }}
                    transition={{ 
                      delay: isOpen ? index * 0.1 : 0,
                      duration: 0.3 
                    }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className={`flex items-center space-x-4 px-5 py-4 rounded-xl mb-2 transition-all duration-300 ${
                      isActive
                        ? 'glass-ultra border border-cyan-400/50 text-cyan-300 shadow-lg'
                        : 'text-gray-300 hover:text-cyan-300 hover:glass-morphism'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;