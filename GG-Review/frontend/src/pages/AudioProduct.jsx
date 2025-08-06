import React, { useEffect, useState } from "react";
import AudioDeviceProductCard from "../components/AudioProductCard";

const AudioDeviceDisplay = () => {
  const [audioDevices, setAudioDevices] = useState([]); 
  const [filteredAudioDevices, setFilteredAudioDevices] = useState([]); // 
  const [brands, setBrands] = useState([]); brands
  const [selectedBrand, setSelectedBrand] = useState(""); 

 
  const fetchAudioDevices = async () => {
    try {
      const response = await fetch("http://localhost:5000/get/audio"); // 
      const data = await response.json();
      setAudioDevices(data);
      setFilteredAudioDevices(data);

      
      const uniqueBrands = Array.from(new Set(data.map((device) => device.brand_name)));
      setBrands(uniqueBrands);
    } catch (error) {
      console.error("Error fetching audio devices:", error);
    }
  };

  
  useEffect(() => {
    fetchAudioDevices();
  }, []);

  
  const handleFilterByBrand = (brand) => {
    setSelectedBrand(brand);
    if (brand === "All") {
      setFilteredAudioDevices(audioDevices);
    } else {
      const filtered = audioDevices.filter((device) => device.brand_name === brand);
      setFilteredAudioDevices(filtered);
    }
  };

  return (
    <div className="gadget-display">
      <h1 className="title">Audio Variables Details</h1>

      {/* Brand Filter Dropdown */}
      <div className="filter-buttons">
        <select
          value={selectedBrand}
          onChange={(e) => handleFilterByBrand(e.target.value)}
        >
          <option value="All">All Brands</option>
          {brands.map((brand, index) => (
            <option key={index} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* Audio Devices Grid */}
      <div className="gadgets-grid">
        {filteredAudioDevices.map((device) => (
          <AudioDeviceProductCard key={device.id} device={device} />
        ))}
      </div>
    </div>
  );
};

export default AudioDeviceDisplay;
