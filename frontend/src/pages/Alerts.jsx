import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Bell, Shield, Zap, MapPin, Clock, Filter, Search, CheckCircle, XCircle } from 'lucide-react';

const Alerts = () => {
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const alerts = [
    {
      id: 1,
      title: 'Critical Water Level Alert',
      description: 'Jaipur DWLR Station 1 has reached critically low water levels (2.1m)',
      severity: 'critical',
      region: 'Rajasthan',
      location: 'Jaipur',
      timestamp: '2 minutes ago',
      status: 'active',
      icon: AlertTriangle,
      coordinates: { lat: 26.9124, lng: 75.7873 },
      affectedPopulation: '50,000+',
      recommendedAction: 'Immediate water conservation measures required'
    },
    {
      id: 2,
      title: 'Rainfall Impact Prediction',
      description: 'AI predicts 25% increase in water levels in Maharashtra due to approaching monsoon',
      severity: 'info',
      region: 'Maharashtra',
      location: 'Mumbai',
      timestamp: '15 minutes ago',
      status: 'active',
      icon: Zap,
      coordinates: { lat: 19.0760, lng: 72.8777 },
      affectedPopulation: '2M+',
      recommendedAction: 'Prepare for recharge optimization'
    },
    {
      id: 3,
      title: 'Water Quality Degradation',
      description: 'Contamination detected in Ahmedabad station affecting water quality index',
      severity: 'warning',
      region: 'Gujarat',
      location: 'Ahmedabad',
      timestamp: '1 hour ago',
      status: 'investigating',
      icon: Shield,
      coordinates: { lat: 23.0225, lng: 72.5714 },
      affectedPopulation: '75,000',
      recommendedAction: 'Water treatment facilities alerted'
    },
    {
      id: 4,
      title: 'System Maintenance Alert',
      description: 'Scheduled maintenance for 5 DWLR stations in Karnataka region',
      severity: 'info',
      region: 'Karnataka',
      location: 'Bangalore',
      timestamp: '2 hours ago',
      status: 'resolved',
      icon: Bell,
      coordinates: { lat: 12.9716, lng: 77.5946 },
      affectedPopulation: 'N/A',
      recommendedAction: 'No action required'
    },
    {
      id: 5,
      title: 'Rapid Depletion Warning',
      description: 'Water levels dropping 0.5m/day in Western Rajasthan stations',
      severity: 'warning',
      region: 'Rajasthan',
      location: 'Jodhpur',
      timestamp: '3 hours ago',
      status: 'active',
      icon: AlertTriangle,
      coordinates: { lat: 26.2389, lng: 73.0243 },
      affectedPopulation: '120,000',
      recommendedAction: 'Activate emergency water distribution'
    },
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'warning': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'info': return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'investigating': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'resolved': return 'text-green-400 bg-green-500/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return AlertTriangle;
      case 'investigating': return Clock;
      case 'resolved': return CheckCircle;
      default: return Bell;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = selectedSeverity === 'all' || alert.severity === selectedSeverity;
    const matchesRegion = selectedRegion === 'all' || alert.region.toLowerCase().includes(selectedRegion.toLowerCase());
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSeverity && matchesRegion && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-16 px-4 max-w-7xl mx-auto premium-scrollbar"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent">
            Alert Management
          </span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Real-time monitoring and intelligent alert system for groundwater management
        </p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
      >
        {[
          { title: 'Active Alerts', count: 3, color: 'text-red-400', bg: 'bg-red-500/20 border-red-500/30' },
          { title: 'Under Investigation', count: 1, color: 'text-yellow-400', bg: 'bg-yellow-500/20 border-yellow-500/30' },
          { title: 'Resolved Today', count: 8, color: 'text-green-400', bg: 'bg-green-500/20 border-green-500/30' },
          { title: 'Total Stations', count: 15247, color: 'text-blue-400', bg: 'bg-blue-500/20 border-blue-500/30' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`glass-ultra rounded-3xl p-6 border-2 ${stat.bg} text-center premium-transition`}
          >
            <div className={`text-3xl font-bold ${stat.color} mb-2`}>
              {stat.count}
            </div>
            <div className="text-gray-300 font-medium">{stat.title}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="glass-ultra rounded-3xl p-8 mb-12 border-2 border-orange-500/20"
      >
        <div className="flex flex-wrap gap-6 items-center">
          <div className="flex items-center space-x-3 glass-morphism rounded-2xl px-6 py-4 flex-1 min-w-80">
            <Search className="w-6 h-6 text-orange-400" />
            <input
              type="text"
              placeholder="Search alerts, locations, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-white placeholder-gray-400 outline-none flex-1 text-lg"
            />
          </div>

          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="glass-morphism border border-orange-500/20 rounded-xl px-4 py-3 text-white focus:border-orange-400 focus:outline-none"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Information</option>
          </select>

          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="glass-morphism border border-orange-500/20 rounded-xl px-4 py-3 text-white focus:border-orange-400 focus:outline-none"
          >
            <option value="all">All Regions</option>
            <option value="rajasthan">Rajasthan</option>
            <option value="maharashtra">Maharashtra</option>
            <option value="gujarat">Gujarat</option>
            <option value="karnataka">Karnataka</option>
          </select>
        </div>
      </motion.div>

      {/* Alerts List */}
      <div className="space-y-8">
        {filteredAlerts.map((alert, index) => {
          const Icon = alert.icon;
          const StatusIcon = getStatusIcon(alert.status);
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 30, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                delay: 0.5 + index * 0.1, 
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.02, 
                y: -5,
                boxShadow: '0 25px 50px rgba(239, 68, 68, 0.3)'
              }}
              className="glass-ultra rounded-3xl p-8 border-2 border-gray-700/30 hover:border-red-500/30 premium-transition relative overflow-hidden"
            >
              {/* Background animation based on severity */}
              <motion.div
                className="absolute inset-0 opacity-5"
                animate={{
                  background: [
                    `radial-gradient(circle at 0% 0%, ${alert.severity === 'critical' ? '#EF4444' : alert.severity === 'warning' ? '#F59E0B' : '#3B82F6'} 0%, transparent 70%)`,
                    `radial-gradient(circle at 100% 100%, ${alert.severity === 'critical' ? '#F87171' : alert.severity === 'warning' ? '#FBBF24' : '#60A5FA'} 0%, transparent 70%)`,
                  ]
                }}
                transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
              />

              <div className="flex items-start space-x-6 relative z-10">
                {/* Icon */}
                <div className={`p-4 rounded-2xl ${
                  alert.severity === 'critical' ? 'bg-gradient-to-r from-red-400 to-rose-500' :
                  alert.severity === 'warning' ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                  'bg-gradient-to-r from-blue-400 to-cyan-500'
                } shadow-lg flex-shrink-0`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-4">
                    <h3 className="text-2xl font-bold text-white">{alert.title}</h3>
                    <div className={`px-3 py-1 rounded-full text-sm font-bold border ${getSeverityColor(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-bold border flex items-center space-x-1 ${getStatusColor(alert.status)}`}>
                      <StatusIcon className="w-4 h-4" />
                      <span>{alert.status.toUpperCase()}</span>
                    </div>
                  </div>

                  <p className="text-gray-300 text-lg leading-relaxed mb-6">{alert.description}</p>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="glass-morphism rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <MapPin className="w-5 h-5 text-cyan-400" />
                        <span className="text-gray-400 text-sm font-medium">Location</span>
                      </div>
                      <div className="text-white font-bold">{alert.location}</div>
                      <div className="text-gray-400 text-sm">{alert.region}</div>
                    </div>

                    <div className="glass-morphism rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock className="w-5 h-5 text-cyan-400" />
                        <span className="text-gray-400 text-sm font-medium">Time</span>
                      </div>
                      <div className="text-white font-bold">{alert.timestamp}</div>
                    </div>

                    <div className="glass-morphism rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Shield className="w-5 h-5 text-cyan-400" />
                        <span className="text-gray-400 text-sm font-medium">Affected</span>
                      </div>
                      <div className="text-white font-bold">{alert.affectedPopulation}</div>
                      <div className="text-gray-400 text-sm">Population</div>
                    </div>

                    <div className="glass-morphism rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Zap className="w-5 h-5 text-cyan-400" />
                        <span className="text-gray-400 text-sm font-medium">Action</span>
                      </div>
                      <div className="text-white font-medium text-sm">{alert.recommendedAction}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4 mt-6 relative z-10">
                {alert.status === 'active' && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 glass-morphism text-yellow-400 rounded-xl border border-yellow-500/30 hover:bg-yellow-500/20 font-medium"
                    >
                      Investigate
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-medium shadow-lg hover:shadow-green-500/25"
                    >
                      Mark Resolved
                    </motion.button>
                  </>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-medium shadow-lg hover:shadow-cyan-500/25"
                >
                  View Details
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Alerts;