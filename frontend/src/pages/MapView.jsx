import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  GeoJSON,
  useMap,
} from "react-leaflet";
import { Search } from "lucide-react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";

// Fix default Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Component to add permanent labels on GeoJSON features
const LabelsLayer = ({ data, labelProp }) => {
  const map = useMap();

  useEffect(() => {
    if (!data) return;

    const labels = L.geoJSON(data, {
      onEachFeature: (feature, layer) => {
        if (feature.properties && feature.properties[labelProp]) {
          const center = layer.getBounds().getCenter();
          const label = L.marker(center, {
            icon: L.divIcon({
              className: "map-label",
              html: feature.properties[labelProp],
            }),
            interactive: false,
          });
          label.addTo(map);
        }
      },
    });

    return () => {
      map.removeLayer(labels);
    };
  }, [data, map, labelProp]);

  return null;
};

const MapView = () => {
  const [stations, setStations] = useState([]);
  const [districts, setDistricts] = useState(null);
  const [states, setStates] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("all");

  // Fetch stations
  useEffect(() => {
    const fetchStations = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/stations");
        setStations(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch stations:", err.message);
      }
    };
    fetchStations();
  }, []);

  // Fetch GeoJSON files
  useEffect(() => {
    fetch("/districts.geojson")
      .then((res) => res.json())
      .then((data) => setDistricts(data));

    fetch("/states.geojson")
      .then((res) => res.json())
      .then((data) => setStates(data));
  }, []);

  // Marker colors
  const getMarkerColor = (status) => {
    switch (status) {
      case "excellent":
        return "#10B981";
      case "good":
        return "#06B6D4";
      case "warning":
        return "#F59E0B";
      case "critical":
        return "#EF4444";
      default:
        return "#6B7280";
    }
  };

  // Filters
  const filteredStations = stations.filter((station) => {
    const stateValue = station.state || "";
    const nameValue = station.stationName || "";
    const matchesState =
      selectedState === "all" ||
      stateValue.toLowerCase().includes(selectedState.toLowerCase());
    const matchesSearch =
      nameValue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stateValue.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesState && matchesSearch;
  });

  const validStations = filteredStations.filter(
    (s) => s.latitude && s.longitude
  );

  // Center of India
  const center = validStations.length
    ? [validStations[0].latitude, validStations[0].longitude]
    : [22.9734, 78.6569];

  // Styles for borders
  const stateStyle = { color: "#000", weight: 1.5, fillOpacity: 0 };
  const districtStyle = { color: "#3388ff", weight: 1, fillOpacity: 0.05 };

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
            {Array.from(
              new Set(stations.map((s) => s.state).filter(Boolean))
            ).map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* Map */}
        <MapContainer center={center} zoom={5} className="w-full h-[75vh]">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap contributors'
          />

          {/* State Borders + Labels */}
          {states && <GeoJSON data={states} style={stateStyle} />}
          {states && <LabelsLayer data={states} labelProp="ST_NM" />}

          {/* District Borders + Labels */}
          {districts && <GeoJSON data={districts} style={districtStyle} />}
          {districts && <LabelsLayer data={districts} labelProp="DISTRICT" />}

          {/* Clustered Markers */}
          <MarkerClusterGroup>
            {validStations.map((station) => (
              <CircleMarker
                key={station.stationCode}
                center={[station.latitude, station.longitude]}
                radius={6}
                fillColor={getMarkerColor(station.status)}
                color="#ffffff"
                weight={1}
                fillOpacity={0.9}
              >
                <Popup>
                  <div className="p-2 min-w-48">
                    <h3 className="font-bold">
                      {station.stationName || "Unknown Station"}
                    </h3>
                    <p>
                      <strong>State:</strong> {station.state || "N/A"}
                    </p>
                    <p>
                      <strong>Water Level:</strong>{" "}
                      {station.waterLevel ?? "N/A"} {station.unit ?? ""}
                    </p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MarkerClusterGroup>
        </MapContainer>
      </div>
    </motion.div>
  );
};

export default MapView;
