import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Droplets, Map, TrendingUp, Shield, Globe, Zap, Brain, Activity, Users } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: Map,
      title: 'Real-time DWLR Mapping',
      description: 'Interactive India map with 15,000+ live stations, clustering, and animated markers',
      color: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Brain,
      title: 'AI-Powered Predictions',
      description: 'Machine learning forecasts using historical data and rainfall patterns',
      color: 'from-purple-400 to-indigo-500',
    },
    {
      icon: Shield,
      title: 'Critical Zone Alerts',
      description: 'Instant notifications for critically low groundwater levels and emergency zones',
      color: 'from-red-400 to-rose-500',
    },
    {
      icon: Globe,
      title: 'Regional Intelligence',
      description: 'State and district-wise water availability insights with trend analysis',
      color: 'from-emerald-400 to-teal-500',
    },
    {
      icon: Zap,
      title: 'Offline-First Architecture',
      description: 'Works seamlessly with poor connectivity, caching essential data locally',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Comprehensive dashboards with predictive models and irrigation advisories',
      color: 'from-pink-400 to-purple-500',
    },
  ];

  const stats = [
    { number: '28', label: 'States Covered', icon: '🗺️', color: 'text-cyan-400' },
    { number: '15,247', label: 'DWLR Stations', icon: '📡', color: 'text-blue-400' },
    { number: '99.9%', label: 'System Uptime', icon: '⚡', color: 'text-emerald-400' },
    { number: '24/7', label: 'Live Monitoring', icon: '🔄', color: 'text-purple-400' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-16"
    >
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.25, 0.8, 0.25, 1] }}
        className="max-w-7xl mx-auto px-4 text-center mb-24"
      >
        {/* Animated Logo */}
        <motion.div
          className="inline-block mb-8"
          animate={{ 
            rotateY: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            rotateY: { duration: 8, repeat: Infinity, ease: "linear" },
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <div className="relative p-8 glass-ultra rounded-full">
            <Droplets className="w-20 h-20 text-cyan-400" />
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{
                boxShadow: [
                  '0 0 30px rgba(6, 182, 212, 0.6)',
                  '0 0 60px rgba(59, 130, 246, 0.8)',
                  '0 0 30px rgba(6, 182, 212, 0.6)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </div>
        </motion.div>
        
        <motion.h1 
          className="text-6xl md:text-8xl font-bold mb-8 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span className="bg-gradient-to-r from-cyan-300 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            AquaWatch
          </span>
          <br />
          <span className="text-4xl md:text-5xl bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            India
          </span>
        </motion.h1>
        
        <motion.p 
          className="text-2xl md:text-3xl text-cyan-200 mb-6 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Revolutionary Groundwater Intelligence Platform
        </motion.p>
        
        <motion.p 
          className="text-lg text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Advanced real-time monitoring, AI-powered predictions, and comprehensive analytics 
          for India's groundwater resources. Empowering farmers, researchers, and policymakers 
          with critical water intelligence for sustainable water management.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Link to="/dashboard">
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 25px 50px rgba(6, 182, 212, 0.5)',
                y: -5
              }}
              whileTap={{ scale: 0.95 }}
              className="group px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700 rounded-2xl text-white font-bold text-xl flex items-center space-x-3 shadow-2xl premium-transition"
            >
              <span>Explore Dashboard</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </Link>
          
          <Link to="/map">
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 glass-ultra rounded-2xl text-cyan-200 font-bold text-xl border-2 border-cyan-400/50 hover:border-cyan-300/70 premium-transition"
            >
              View Live Map
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 mb-24"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                delay: 0.6 + index * 0.1, 
                duration: 0.6,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.08, 
                y: -10,
                boxShadow: '0 20px 40px rgba(6, 182, 212, 0.3)'
              }}
              className="glass-ultra rounded-3xl p-8 text-center border-2 border-cyan-500/20 premium-hover"
            >
              <div className="text-5xl mb-4">{stat.icon}</div>
              <motion.div 
                className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color}`}
                animate={{
                  textShadow: [
                    '0 0 10px currentColor',
                    '0 0 20px currentColor',
                    '0 0 10px currentColor',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 mb-24"
      >
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            Revolutionary Features
          </motion.h2>
          <motion.p 
            className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            Advanced technology meets water resource management with cutting-edge features 
            designed for comprehensive monitoring and predictive analytics.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: 0.8 + index * 0.15, 
                  duration: 0.8,
                  ease: [0.25, 0.8, 0.25, 1]
                }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.03,
                  boxShadow: '0 25px 60px rgba(6, 182, 212, 0.4)'
                }}
                className="glass-ultra rounded-3xl p-10 border-2 border-gray-700/30 hover:border-cyan-500/50 premium-transition group"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className={`inline-flex p-4 bg-gradient-to-r ${feature.color} rounded-2xl mb-6 shadow-lg`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 luxury-transition">
                  {feature.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed text-lg">
                  {feature.description}
                </p>
                
                <motion.div
                  className="mt-6 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="max-w-5xl mx-auto px-4 text-center"
      >
        <div className="glass-ultra rounded-3xl p-16 border-2 border-cyan-500/30 relative overflow-hidden">
          {/* Background animation */}
          <motion.div
            className="absolute inset-0 opacity-20"
            animate={{
              background: [
                'radial-gradient(circle at 30% 30%, #06b6d4 0%, transparent 60%)',
                'radial-gradient(circle at 70% 70%, #3b82f6 0%, transparent 60%)',
                'radial-gradient(circle at 30% 70%, #8b5cf6 0%, transparent 60%)',
                'radial-gradient(circle at 70% 30%, #06b6d4 0%, transparent 60%)',
              ]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mb-8 relative z-10"
          >
            <Droplets className="w-16 h-16 text-cyan-400 mx-auto" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 relative z-10">
            Transform Water Management Today
          </h2>
          
          <p className="text-gray-300 mb-10 text-xl leading-relaxed relative z-10">
            Join thousands of professionals already making data-driven water decisions 
            with India's most advanced groundwater intelligence platform
          </p>
          
          <Link to="/dashboard">
            <motion.button
              whileHover={{ 
                scale: 1.08,
                boxShadow: '0 30px 60px rgba(6, 182, 212, 0.6)',
                y: -8
              }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-6 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700 rounded-2xl text-white font-bold text-xl shadow-2xl relative z-10 premium-transition"
            >
              Start Monitoring Now
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LandingPage;