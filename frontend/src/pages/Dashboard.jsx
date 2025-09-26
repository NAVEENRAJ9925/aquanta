import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { Droplets, TrendingUp, TrendingDown, AlertTriangle, MapPin, Activity, Filter, Calendar, Users, Zap, Brain, Shield } from 'lucide-react';

const Dashboard = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedMetric, setSelectedMetric] = useState('waterLevel');

  // Enhanced mock data
  const waterLevelData = [
    { date: '2024-01-01', level: 12.5, rainfall: 2.3, temperature: 28, prediction: 12.8 },
    { date: '2024-01-02', level: 12.2, rainfall: 0.5, temperature: 29, prediction: 12.4 },
    { date: '2024-01-03', level: 11.8, rainfall: 15.2, temperature: 26, prediction: 13.1 },
    { date: '2024-01-04', level: 13.1, rainfall: 8.7, temperature: 27, prediction: 13.5 },
    { date: '2024-01-05', level: 13.8, rainfall: 0.0, temperature: 31, prediction: 13.2 },
    { date: '2024-01-06', level: 13.4, rainfall: 3.2, temperature: 30, prediction: 13.0 },
    { date: '2024-01-07', level: 12.9, rainfall: 12.1, temperature: 28, prediction: 13.8 },
  ];

  const stateDistribution = [
    { name: 'Rajasthan', value: 1847, color: '#ef4444', status: 'critical' },
    { name: 'Maharashtra', value: 1523, color: '#f97316', status: 'warning' },
    { name: 'Gujarat', value: 1289, color: '#eab308', status: 'warning' },
    { name: 'Karnataka', value: 1156, color: '#22c55e', status: 'good' },
    { name: 'Tamil Nadu', value: 987, color: '#06b6d4', status: 'good' },
    { name: 'Others', value: 8198, color: '#6366f1', status: 'mixed' },
  ];

  const criticalStations = [
    { id: 1, name: 'Jaipur DWLR Station 1', state: 'Rajasthan', level: 2.1, status: 'critical', lastUpdate: '2 mins ago', trend: -0.3 },
    { id: 2, name: 'Mumbai DWLR Station 3', state: 'Maharashtra', level: 3.4, status: 'warning', lastUpdate: '5 mins ago', trend: -0.1 },
    { id: 3, name: 'Ahmedabad DWLR Station 2', state: 'Gujarat', level: 1.8, status: 'critical', lastUpdate: '1 min ago', trend: -0.5 },
    { id: 4, name: 'Bangalore DWLR Station 5', state: 'Karnataka', level: 4.2, status: 'warning', lastUpdate: '3 mins ago', trend: 0.2 },
  ];

  const kpiData = [
    {
      title: 'Active DWLR Stations',
      value: '15,247',
      change: '+127',
      trend: 'up',
      icon: Activity,
      color: 'from-green-400 to-emerald-500',
      percentage: 98.3
    },
    {
      title: 'Critical Level Alerts',
      value: '523',
      change: '-45',
      trend: 'down',
      icon: AlertTriangle,
      color: 'from-red-400 to-rose-500',
      percentage: 3.4
    },
    {
      title: 'Average Water Level',
      value: '12.8m',
      change: '+2.3m',
      trend: 'up',
      icon: Droplets,
      color: 'from-cyan-400 to-blue-500',
      percentage: 67.2
    },
    {
      title: 'AI Prediction Accuracy',
      value: '94.7%',
      change: '+1.2%',
      trend: 'up',
      icon: Brain,
      color: 'from-purple-400 to-indigo-500',
      percentage: 94.7
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'warning': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'good': return 'text-green-400 bg-green-500/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-16 px-4 max-w-7xl mx-auto premium-scrollbar"
    >
      {/* Enhanced Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.8, 0.25, 1] }}
        className="mb-12 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
            Intelligent Dashboard
          </span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Real-time groundwater intelligence with AI-powered insights for India's water resources
        </p>
      </motion.div>

      {/* Enhanced Filter Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="glass-ultra rounded-3xl p-8 mb-12 border-2 border-cyan-500/20"
      >
        <div className="flex flex-wrap gap-6 items-center justify-between">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center space-x-3">
              <Calendar className="w-6 h-6 text-cyan-400" />
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="bg-gray-800/70 border-2 border-gray-600/50 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none luxury-transition"
              >
                <option value="1d">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 3 Months</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-3">
              <MapPin className="w-6 h-6 text-cyan-400" />
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="bg-gray-800/70 border-2 border-gray-600/50 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none luxury-transition"
              >
                <option value="all">All States</option>
                <option value="rajasthan">Rajasthan</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="gujarat">Gujarat</option>
                <option value="karnataka">Karnataka</option>
              </select>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-medium shadow-lg hover:shadow-cyan-500/25 luxury-transition"
          >
            <Filter className="w-5 h-5" />
            <span>Advanced Filters</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Premium KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                delay: 0.3 + index * 0.1, 
                duration: 0.6,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.03,
                boxShadow: '0 25px 50px rgba(6, 182, 212, 0.4)'
              }}
              className="glass-ultra rounded-3xl p-8 border-2 border-gray-700/30 hover:border-cyan-500/50 premium-transition relative overflow-hidden"
            >
              {/* Background animation */}
              <motion.div
                className="absolute inset-0 opacity-10"
                animate={{
                  background: [
                    `radial-gradient(circle at 0% 0%, ${kpi.color.split(' ')[1]} 0%, transparent 70%)`,
                    `radial-gradient(circle at 100% 100%, ${kpi.color.split(' ')[3]} 0%, transparent 70%)`,
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
              />
              
              <div className="flex items-center justify-between mb-6 relative z-10">
                <div className={`p-4 bg-gradient-to-r ${kpi.color} rounded-2xl shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className={`flex items-center space-x-2 text-sm font-medium ${
                  kpi.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {kpi.trend === 'up' ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  <span>{kpi.change}</span>
                </div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-gray-400 text-sm font-medium mb-2">{kpi.title}</h3>
                <p className="text-3xl font-bold text-white mb-4">{kpi.value}</p>
                
                {/* Progress bar */}
                <div className="w-full bg-gray-700/50 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full bg-gradient-to-r ${kpi.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${kpi.percentage}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 1.5, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Enhanced Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        {/* Advanced Water Level Trend */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="glass-ultra rounded-3xl p-8 border-2 border-gray-700/30 relative overflow-hidden"
        >
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
            <TrendingUp className="w-6 h-6 text-cyan-400" />
            <span>Water Level Predictions</span>
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={waterLevelData}>
                <defs>
                  <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorPrediction" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(17, 24, 39, 0.95)', 
                    border: '2px solid #374151',
                    borderRadius: '16px',
                    backdropFilter: 'blur(16px)'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="level" 
                  stroke="#06b6d4" 
                  fillOpacity={1}
                  fill="url(#colorLevel)"
                  strokeWidth={3}
                />
                <Area 
                  type="monotone" 
                  dataKey="prediction" 
                  stroke="#8b5cf6" 
                  fillOpacity={1}
                  fill="url(#colorPrediction)"
                  strokeWidth={3}
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Enhanced State Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="glass-ultra rounded-3xl p-8 border-2 border-gray-700/30"
        >
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
            <MapPin className="w-6 h-6 text-cyan-400" />
            <span>Regional Distribution</span>
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stateDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={50}
                  paddingAngle={2}
                >
                  {stateDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(17, 24, 39, 0.95)', 
                    border: '2px solid #374151',
                    borderRadius: '16px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-6">
            {stateDistribution.map((item, index) => (
              <motion.div 
                key={index} 
                className="flex items-center space-x-3 p-3 glass-morphism rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <div 
                  className="w-4 h-4 rounded-full shadow-lg"
                  style={{ backgroundColor: item.color }}
                />
                <div className="flex-1">
                  <span className="text-sm text-gray-300 font-medium">{item.name}</span>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Premium Critical Stations Alert */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="glass-ultra rounded-3xl p-8 border-2 border-red-500/20"
      >
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
          <AlertTriangle className="w-6 h-6 text-red-400" />
          <span>Critical Monitoring Stations</span>
          <motion.span
            className="px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-full text-red-400 text-sm font-medium"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {criticalStations.length} Alerts
          </motion.span>
        </h3>
        
        <div className="space-y-6">
          {criticalStations.map((station, index) => (
            <motion.div
              key={station.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, x: 10 }}
              className="flex items-center justify-between p-6 glass-morphism rounded-2xl border border-gray-700/50 hover:border-red-500/30 luxury-transition"
            >
              <div className="flex items-center space-x-6">
                <div className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${getStatusColor(station.status)}`}>
                  {station.status.toUpperCase()}
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{station.name}</h4>
                  <p className="text-gray-400 flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{station.state}</span>
                  </p>
                </div>
              </div>
              
              <div className="text-right space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-bold text-white">{station.level}m</span>
                  <span className={`flex items-center space-x-1 text-sm ${
                    station.trend > 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {station.trend > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    <span>{Math.abs(station.trend)}</span>
                  </span>
                </div>
                <p className="text-gray-400 text-sm">{station.lastUpdate}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;