"use client";

import React, { useState } from "react";
import { DeviceFrameset } from "react-device-frameset";
import "react-device-frameset/styles/marvel-devices.min.css";

type DeviceType = "iPhone 8" | "iPhone X" | "iPhone 8 Plus" | "iPhone 5s" | "iPhone 5c" | "iPhone 4s" | "Galaxy Note 8" | "Nexus 5" | "Lumia 920" | "Samsung Galaxy S5" | "HTC One" | "iPad Mini" | "MacBook Pro";

const iosDevices: DeviceType[] = [
  "iPhone X",
  "iPhone 8 Plus", 
  "iPhone 8",
  "iPhone 5s",
  "iPhone 5c",
  "iPhone 4s",
  "iPad Mini"
];

const androidDevices: DeviceType[] = [
  "Samsung Galaxy S5",
  "Galaxy Note 8",
  "Nexus 5",
  "HTC One"
];

const allDevices: DeviceType[] = [
  ...iosDevices,
  ...androidDevices,
  "MacBook Pro",
  "Lumia 920"
];

function PhonePreview({
  children,
  device,
  zoom,
  showSelector = true,
  deviceType = "all",
}: {
  children: React.ReactNode;
  device?: DeviceType;
  zoom?: number;
  showSelector?: boolean;
  deviceType?: "ios" | "android" | "all";
}) {
  // Set default device based on deviceType
  const getDefaultDevice = (): DeviceType => {
    if (device && (iosDevices.includes(device) || androidDevices.includes(device) || allDevices.includes(device))) {
      return device;
    }
    switch (deviceType) {
      case "ios": return "iPhone X";
      case "android": return "Samsung Galaxy S5";
      default: return "iPhone 8";
    }
  };

  const [selectedDevice, setSelectedDevice] = useState<DeviceType>(getDefaultDevice());
  
  // Update selectedDevice if device prop changes
  React.useEffect(() => {
    if (device && (iosDevices.includes(device) || androidDevices.includes(device) || allDevices.includes(device))) {
      setSelectedDevice(device);
    }
  }, [device]);

  // Get device list based on deviceType
  const getDeviceList = () => {
    switch (deviceType) {
      case "ios": return iosDevices;
      case "android": return androidDevices;
      default: return allDevices;
    }
  };

  const deviceList = getDeviceList();

  // Get optimal zoom level for each device to look great while maintaining proportions
  const getOptimalZoom = (deviceName: DeviceType): number => {
    if (zoom !== undefined) return zoom; // Use provided zoom if specified
    
    // Device-specific zoom levels optimized for visual appeal and natural proportions
    const deviceZoomMap: Record<DeviceType, number> = {
      "iPhone X": 0.65,
      "iPhone 8 Plus": 0.7,
      "iPhone 8": 0.75,
      "iPhone 5s": 0.85,
      "iPhone 5c": 0.85,
      "iPhone 4s": 0.9,
      "iPad Mini": 0.4,
      "Samsung Galaxy S5": 0.8,
      "Galaxy Note 8": 0.6,
      "Nexus 5": 0.8,
      "HTC One": 0.8,
      "Lumia 920": 0.8,
      "MacBook Pro": 0.35
    };
    
    return deviceZoomMap[deviceName] || 0.7;
  };

  const currentZoom = getOptimalZoom(selectedDevice);

  return (
    <div style={{ 
      fontFamily: 'inherit',
      margin: 0,
      padding: 0,
      display: 'inline-block',
      verticalAlign: 'top'
    }}>
      {showSelector && (
        <div style={{ 
          marginBottom: '12px',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '12px',
            color: '#666',
            marginBottom: '6px',
            fontWeight: 500
          }}>
            Device Frame
          </div>
          <select 
            value={selectedDevice}
            onChange={(e) => {
              const newDevice = e.target.value as DeviceType;
              setSelectedDevice(newDevice);
            }}
            style={{
              padding: '8px 12px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '13px',
              backgroundColor: 'white',
              fontFamily: 'inherit',
              color: '#333',
              cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              outline: 'none',
              minWidth: '180px',
              transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#007AFF';
              e.target.style.boxShadow = '0 2px 8px rgba(0,122,255,0.2)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e0e0e0';
              e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            }}
          >
            {deviceList.map((deviceOption) => (
              <option key={deviceOption} value={deviceOption}>
                {deviceOption}
              </option>
            ))}
          </select>
        </div>
      )}
      <div 
        className="device-frameset"
        style={{ 
          margin: '0 !important',
          padding: '0 !important',
          lineHeight: 0,
          display: 'block',
          position: 'relative'
        }}
      >
        <DeviceFrameset 
          device={selectedDevice as any} 
          zoom={currentZoom}
          style={{ margin: 0, padding: 0 }}
        >
          {children}
        </DeviceFrameset>
      </div>
    </div>
  );
}

export default PhonePreview;
