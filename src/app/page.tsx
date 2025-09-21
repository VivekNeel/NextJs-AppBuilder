// app/frames/page.tsx
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Provider as PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import ContentEditor, { type AppContent } from "./ContentEditor";
// If you set up an IconsProvider earlier, wrap with it here too

const PhonePreview = dynamic(() => import("./PhonePreview"), { ssr: false });
const HomePreview = dynamic(() => import("./HomePreview"), { ssr: false });

export default function FramesPage() {
  const [appContent, setAppContent] = useState<AppContent>({
    welcomeTitle: "Welcome",
    welcomeSubtitle: "React Native Paper • Preview",
    welcomeDescription:
      "This is a simple home screen preview rendered with React Native Paper components (Card, List, FAB) inside a device frame.",
    menuItems: {
      profile: { title: "Profile", description: "View your profile" },
      settings: { title: "Settings", description: "Adjust preferences" },
      help: { title: "Help", description: "Get support" },
    },
  });

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <div
          style={{
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
            margin: 0,
            minHeight: "100vh",
            boxSizing: "border-box",
            backgroundColor: "#fafafa",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h1
            style={{
              margin: "8px 0 16px 0",
              fontSize: "24px",
              fontWeight: 700,
              textAlign: "center",
              color: "#1a1a1a",
              padding: "0 20px",
            }}
          >
            📱 Device Preview CMS
          </h1>

          {/* Main CMS Layout - Side by Side */}
          <div
            style={{
              display: "flex",
              flex: 1,
              gap: "20px",
              padding: "0 20px 20px 20px",
              minHeight: "calc(100vh - 80px)",
              flexWrap: "wrap",
            }}
          >
            {/* Left Side - Content Editor */}
            <div
              style={{
                flex: 1,
              }}
            >
              <ContentEditor
                content={appContent}
                onContentChange={setAppContent}
              />
            </div>

            {/* Right Side - Device Preview */}
            <div
              style={{
                flex: 1,
                minWidth: "350px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-start",
                backgroundColor: "#ffffff",
                borderRadius: "12px",
                padding: "20px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                border: "1px solid #e0e0e0",
              }}
            >
              <h3
                style={{
                  margin: "0 0 16px 0",
                  color: "#2c2c2c",
                  fontSize: "18px",
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                🔄 Live Preview
              </h3>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    color: "#666",
                    textAlign: "center",
                    marginBottom: "8px",
                  }}
                >
                  Changes update instantly as you type
                </div>

                <PhonePreview
                  device="iPhone X"
                  showSelector={true}
                  deviceType="all"
                >
                  <HomePreview content={appContent} />
                </PhonePreview>
              </div>
            </div>
          </div>
        </div>
      </SafeAreaProvider>
    </PaperProvider>
  );
}
