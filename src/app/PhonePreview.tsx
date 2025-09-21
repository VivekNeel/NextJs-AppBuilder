"use client";

import * as React from "react";

// 👇 Try both ways
import * as FramesetLib from "react-device-frameset";
import "react-device-frameset/styles/marvel-devices.min.css";
import { SafeAreaView } from "react-native-safe-area-context";

console.log("FramesetLib import:", FramesetLib);

const DeviceFrameset =
  (FramesetLib as any).DeviceFrameset || (FramesetLib as any).default;

function PhonePreview({
  children,
  device,
  color,
  width,
  height,
  landscape,
}: {
  children: React.ReactNode;
  device: string;
  color: string;
  width: number;
  height: number;
  landscape: boolean;
}) {
  console.log("DeviceFrameset resolved:", DeviceFrameset);
  if (!DeviceFrameset) {
    return <div>❌ DeviceFrameset not found</div>;
  }

  return (
      <DeviceFrameset
        device={device}
        color={color}
        width={width}
        height={height}
        landscape={landscape}
      >
        {children}
      </DeviceFrameset>
  );
}

export default PhonePreview;
