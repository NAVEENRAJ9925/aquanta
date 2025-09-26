import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Search } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapView = () => {
  const [stations, setStations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('all');

  // Fetch stations with latest water levels
  useEffect(() => {
    const fetchStations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/stations');
        setStations(res.data.data || []);
      } catch (err) {
        console.error('Failed to fetch stations:', err.message);
      }
    };

    fetchStations();
  }, []);

  const getMarkerColor = (status) => {
    switch (status) {
      case 'excellent': return '#10B981';
      case 'good': return '#06B6D4';
      case 'warning': return '#F59E0B';
      case 'critical': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent': return '💧';
      case 'good': return '✅';
      case 'warning': return '⚠️';
      case 'critical': return '🚨';
      default: return '📍';
    }
  };

  // Filter stations based on search and state
  const filteredStations = stations.filter(station => {
    const stateValue = station.state || '';
    const nameValue = station.stationName || '';
    const matchesState = selectedState === 'all' || stateValue.toLowerCase().includes(selectedState.toLowerCase());
    const matchesSearch = nameValue.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          stateValue.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesState && matchesSearch;
  });

  const center = [20.5937, 78.9629]; // India center

  return (
    <motion.div className="pt-32 pb-16 px-4 h-screen">
      <div className="max-w-7xl mx-auto h-full">
        {/* Search and filters */}
        <div className="flex flex-wrap gap-6 mb-6">
          <div className="flex items-center space-x-3">
            <Search className="w-6 h-6 text-cyan-400" />
            <input
              type="text"
              placeholder="Search stations or states..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg outline-none"
            />
          </div>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg outline-none"
          >
            <option value="all">All States</option>
            {Array.from(new Set(stations.map(s => s.state))).map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        {/* Map */}
        <MapContainer center={center} zoom={5} className="w-full h-[75vh]">
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
          />

          {filteredStations.map(station => (
            <CircleMarker
              key={station.stationCode}
              center={[station.latitude, station.longitude]}
              radius={8 + (station.waterLevel / 3)}
              fillColor={getMarkerColor(station.status)}
              color="#ffffff"
              weight={2}
              fillOpacity={0.8}
            >
              <Popup>
                <div className="p-2 min-w-48">
                  <div className="flex items-center space-x-2 mb-2">
                    <span>{getStatusIcon(station.status)}</span>
                    <h3 className="font-bold">{station.stationName}</h3>
                  </div>
                  <div>
                    <p><strong>State:</strong> {station.state}</p>
                    <p><strong>Water Level:</strong> {station.waterLevel} {station.unit}</p>
                    {station.dataTime && (
                      <p><strong>Last Measured:</strong> {new Date(station.dataTime).toLocaleString()}</p>
                    )}
                    <p><strong>Status:</strong> {station.status}</p>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </motion.div>
  );
};

export default MapView;
