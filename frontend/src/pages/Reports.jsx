import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, Filter, BarChart3, TrendingUp, Map, Users, Droplets, Activity } from 'lucide-react';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('monthly');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [dateRange, setDateRange] = useState('current');

  const reportTypes = [
    {
      id: 'monthly',
      title: 'Monthly Water Level Report',
      description: 'Comprehensive monthly analysis of groundwater levels across all monitored regions',
      icon: BarChart3,
      size: '2.4 MB',
      lastUpdated: '2 hours ago',
      downloadCount: 1247,
    },
    {
      id: 'regional',
      title: 'Regional Analysis Report',
      description: 'State-wise detailed groundwater assessment with trend analysis and predictions',
      icon: Map,
      size: '3.8 MB',
      lastUpdated: '6 hours ago',
      downloadCount: 892,
    },
    {
      id: 'critical',
      title: 'Critical Zones Report',
      description: 'Emergency alert zones and rapid depletion areas requiring immediate attention',
      icon: TrendingUp,
      size: '1.9 MB',
      lastUpdated: '1 hour ago',
      downloadCount: 2156,
    },
    {
      id: 'quality',
      title: 'Water Quality Assessment',
      description: 'Chemical composition and quality parameters analysis across DWLR stations',
      icon: Droplets,
      size: '4.2 MB',
      lastUpdated: '4 hours ago',
      downloadCount: 734,
    },
    {
      id: 'forecasting',
      title: 'AI Prediction Report',
      description: 'Machine learning based forecasts and seasonal pattern predictions',
      icon: Activity,
      size: '3.1 MB',
      lastUpdated: '3 hours ago',
      downloadCount: 1543,
    },
    {
      id: 'impact',
      title: 'Socio-Economic Impact Analysis',
      description: 'Assessment of groundwater changes on agriculture and population centers',
      icon: Users,
      size: '5.6 MB',
      lastUpdated: '8 hours ago',
      downloadCount: 621,
    },
  ];

  const quickStats = [
    { label: 'Total Reports Generated', value: '1,247', icon: FileText, color: 'text-blue-400' },
    { label: 'Downloads This Month', value: '8,392', icon: Download, color: 'text-green-400' },
    { label: 'Active Subscribers', value: '2,156', icon: Users, color: 'text-purple-400' },
    { label: 'Automated Reports', value: '156', icon: Activity, color: 'text-cyan-400' },
  ];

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
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-500 bg-clip-text text-transparent">
            Reports & Analytics
          </span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Comprehensive reporting system with automated insights and downloadable analytics
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
      >
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-ultra rounded-3xl p-6 border-2 border-blue-500/20 text-center premium-transition"
            >
              <Icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
              <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="glass-ultra rounded-3xl p-8 mb-12 border-2 border-purple-500/20"
      >
        <div className="flex flex-wrap gap-6 items-center justify-between">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-3">
              <Calendar className="w-6 h-6 text-purple-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="glass-morphism border border-purple-500/20 rounded-xl px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
              >
                <option value="current">Current Month</option>
                <option value="last3">Last 3 Months</option>
                <option value="last6">Last 6 Months</option>
                <option value="yearly">This Year</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>

            <div className="flex items-center space-x-3">
              <Map className="w-6 h-6 text-purple-400" />
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="glass-morphism border border-purple-500/20 rounded-xl px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
              >
                <option value="all">All Regions</option>
                <option value="northern">Northern Plains</option>
                <option value="western">Western Arid</option>
                <option value="central">Central Plateau</option>
                <option value="eastern">Eastern Plains</option>
                <option value="southern">Southern Peninsula</option>
              </select>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-xl shadow-lg hover:shadow-purple-500/25 font-medium"
          >
            <Filter className="w-5 h-5" />
            <span>Generate Custom Report</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reportTypes.map((report, index) => {
          const Icon = report.icon;
          return (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 30, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                delay: 0.5 + index * 0.1, 
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.03, 
                y: -10,
                rotateX: 5,
                boxShadow: '0 25px 50px rgba(99, 102, 241, 0.4)'
              }}
              className="glass-ultra rounded-3xl p-8 border-2 border-gray-700/30 hover:border-purple-500/50 premium-transition relative overflow-hidden"
            >
              {/* Background animation */}
              <motion.div
                className="absolute inset-0 opacity-5"
                animate={{
                  background: [
                    'radial-gradient(circle at 0% 0%, #8B5CF6 0%, transparent 70%)',
                    'radial-gradient(circle at 100% 100%, #06B6D4 0%, transparent 70%)',
                    'radial-gradient(circle at 0% 100%, #3B82F6 0%, transparent 70%)',
                  ]
                }}
                transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
              />

              <div className="relative z-10">
                {/* Icon and Title */}
                <div className="flex items-start space-x-4 mb-6">
                  <div className="p-4 bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl shadow-lg flex-shrink-0">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{report.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{report.description}</p>
                  </div>
                </div>

                {/* Report Details */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">File Size:</span>
                    <span className="text-white font-medium">{report.size}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Last Updated:</span>
                    <span className="text-cyan-400 font-medium">{report.lastUpdated}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Downloads:</span>
                    <span className="text-green-400 font-medium">{report.downloadCount.toLocaleString()}</span>
                  </div>
                </div>

                {/* Progress Bar (Mock popularity indicator) */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Popularity</span>
                    <span className="text-white">{Math.round((report.downloadCount / 2500) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-700/50 rounded-full h-2">
                    <motion.div
                      className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${(report.downloadCount / 2500) * 100}%` }}
                      transition={{ delay: 0.7 + index * 0.1, duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-medium shadow-lg hover:shadow-green-500/25"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-3 glass-morphism text-cyan-400 rounded-xl border border-cyan-500/30 hover:bg-cyan-500/20"
                  >
                    <FileText className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Subscription Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mt-16 glass-ultra rounded-3xl p-12 border-2 border-cyan-500/20 text-center relative overflow-hidden"
      >
        {/* Background animation */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            background: [
              'radial-gradient(circle at 30% 30%, #06b6d4 0%, transparent 60%)',
              'radial-gradient(circle at 70% 70%, #8b5cf6 0%, transparent 60%)',
              'radial-gradient(circle at 30% 70%, #3b82f6 0%, transparent 60%)',
              'radial-gradient(circle at 70% 30%, #06b6d4 0%, transparent 60%)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="relative z-10">
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="mb-6"
          >
            <FileText className="w-16 h-16 text-cyan-400 mx-auto" />
          </motion.div>

          <h2 className="text-3xl font-bold text-white mb-4">
            Automated Report Subscriptions
          </h2>
          <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto">
            Never miss critical updates. Subscribe to automated report delivery and stay informed 
            about groundwater changes in your areas of interest.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 25px 50px rgba(6, 182, 212, 0.5)'
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold text-lg shadow-2xl premium-transition"
            >
              Subscribe to Reports
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass-ultra text-cyan-300 rounded-xl border-2 border-cyan-400/50 hover:border-cyan-300/70 premium-transition"
            >
              Manage Subscriptions
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Reports;