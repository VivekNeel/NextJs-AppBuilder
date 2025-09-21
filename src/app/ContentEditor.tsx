"use client";

import { useState } from "react";

export interface AppContent {
  welcomeTitle: string;
  welcomeSubtitle: string;
  welcomeDescription: string;
  menuItems: {
    profile: { title: string; description: string };
    settings: { title: string; description: string };
    help: { title: string; description: string };
  };
}

interface ContentEditorProps {
  content: AppContent;
  onContentChange: (content: AppContent) => void;
}

export default function ContentEditor({
  content,
  onContentChange,
}: ContentEditorProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const updateContent = (path: string, value: string) => {
    const newContent = { ...content };
    const keys = path.split(".");
    let current: Record<string, unknown> = newContent;

    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]] as Record<string, unknown>;
    }
    current[keys[keys.length - 1]] = value;

    onContentChange(newContent);
  };

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #e0e0e0",
        borderRadius: "12px",
        padding: isExpanded ? "20px" : "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        height: "fit-content",
        maxHeight: "calc(100vh - 120px)",
        overflowY: "auto",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: isExpanded ? "20px" : "0",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "18px",
            fontWeight: 700,
            color: "#1a1a1a",
          }}
        >
          ✏️ Content Editor
        </h2>
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            background: "none",
            border: "1px solid #e0e0e0",
            borderRadius: "6px",
            padding: "6px 12px",
            cursor: "pointer",
            fontSize: "12px",
            color: "#666",
          }}
        >
          {isExpanded ? "Collapse" : "Expand"}
        </button>
      </div>

      {isExpanded && (
          <div style={{ 
            display: "grid", 
            gap: "20px",
            width: "100%",
            boxSizing: "border-box",
            overflow: "hidden"
          }}>
          {/* Welcome Card Section */}
          <div
            style={{
              backgroundColor: "#f8f9fa",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid #e9ecef",
              width: "100%",
              boxSizing: "border-box",
              overflow: "hidden"
            }}
          >
            <h3
              style={{
                margin: "0 0 12px 0",
                fontSize: "16px",
                fontWeight: 600,
                color: "#2c2c2c",
              }}
            >
              Welcome Card
            </h3>

              <div style={{ 
                display: "grid", 
                gap: "12px",
                width: "100%",
                boxSizing: "border-box"
              }}>
                 <div style={{ minWidth: 0, overflow: "hidden" }}>
                   <label
                  htmlFor="welcome-title"
                  style={{
                    display: "block",
                    marginBottom: "4px",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#555",
                  }}
                >
                  Title
                </label>
                <input
                  id="welcome-title"
                  type="text"
                  value={content.welcomeTitle}
                  onChange={(e) =>
                    updateContent("welcomeTitle", e.target.value)
                  }
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: "6px",
                    fontSize: "14px",
                     fontFamily: "inherit",
                     boxSizing: "border-box",
                   }}
                />
              </div>

                 <div style={{ minWidth: 0, overflow: "hidden" }}>
                   <label
                  htmlFor="welcome-subtitle"
                  style={{
                    display: "block",
                    marginBottom: "4px",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#555",
                  }}
                >
                  Subtitle
                </label>
                <input
                  id="welcome-subtitle"
                  type="text"
                  value={content.welcomeSubtitle}
                  onChange={(e) =>
                    updateContent("welcomeSubtitle", e.target.value)
                  }
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: "6px",
                    fontSize: "14px",
                     fontFamily: "inherit",
                     boxSizing: "border-box",
                   }}
                />
              </div>

                 <div style={{ minWidth: 0, overflow: "hidden" }}>
                   <label
                  htmlFor="welcome-description"
                  style={{
                    display: "block",
                    marginBottom: "4px",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#555",
                  }}
                >
                  Description
                </label>
                <textarea
                  id="welcome-description"
                  value={content.welcomeDescription}
                  onChange={(e) =>
                    updateContent("welcomeDescription", e.target.value)
                  }
                  rows={3}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: "6px",
                    fontSize: "14px",
                    fontFamily: "inherit",
                    resize: "vertical",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Menu Items Section */}
          <div
            style={{
              backgroundColor: "#f8f9fa",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid #e9ecef",
              width: "100%",
              boxSizing: "border-box",
              overflow: "hidden"
            }}
          >
            <h3
              style={{
                margin: "0 0 12px 0",
                fontSize: "16px",
                fontWeight: 600,
                color: "#2c2c2c",
              }}
            >
              Menu Items
            </h3>

            <div style={{ display: "grid", gap: "16px" }}>
              {/* Profile Item */}
               <div
                 style={{
                   display: "grid",
                   gap: "8px",
                   gridTemplateColumns: "1fr 1fr",
                   width: "100%",
                   boxSizing: "border-box",
                   minWidth: 0
                 }}
               >
                 <div style={{ minWidth: 0, overflow: "hidden" }}>
                   <label
                    htmlFor="profile-title"
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#555",
                    }}
                  >
                    Profile Title
                  </label>
                  <input
                    id="profile-title"
                    type="text"
                    value={content.menuItems.profile.title}
                    onChange={(e) =>
                      updateContent("menuItems.profile.title", e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "6px 10px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "13px",
                     fontFamily: "inherit",
                     boxSizing: "border-box",
                   }}
                  />
                </div>
                 <div style={{ minWidth: 0, overflow: "hidden" }}>
                   <label
                    htmlFor="profile-description"
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#555",
                    }}
                  >
                    Profile Description
                  </label>
                  <input
                    id="profile-description"
                    type="text"
                    value={content.menuItems.profile.description}
                    onChange={(e) =>
                      updateContent(
                        "menuItems.profile.description",
                        e.target.value
                      )
                    }
                    style={{
                      width: "100%",
                      padding: "6px 10px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "13px",
                     fontFamily: "inherit",
                     boxSizing: "border-box",
                   }}
                  />
                </div>
              </div>

              {/* Settings Item */}
               <div
                 style={{
                   display: "grid",
                   gap: "8px",
                   gridTemplateColumns: "1fr 1fr",
                   width: "100%",
                   boxSizing: "border-box",
                   minWidth: 0
                 }}
               >
                 <div style={{ minWidth: 0, overflow: "hidden" }}>
                   <label
                    htmlFor="settings-title"
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#555",
                    }}
                  >
                    Settings Title
                  </label>
                  <input
                    id="settings-title"
                    type="text"
                    value={content.menuItems.settings.title}
                    onChange={(e) =>
                      updateContent("menuItems.settings.title", e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "6px 10px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "13px",
                     fontFamily: "inherit",
                     boxSizing: "border-box",
                   }}
                  />
                </div>
                 <div style={{ minWidth: 0, overflow: "hidden" }}>
                   <label
                    htmlFor="settings-description"
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#555",
                    }}
                  >
                    Settings Description
                  </label>
                  <input
                    id="settings-description"
                    type="text"
                    value={content.menuItems.settings.description}
                    onChange={(e) =>
                      updateContent(
                        "menuItems.settings.description",
                        e.target.value
                      )
                    }
                    style={{
                      width: "100%",
                      padding: "6px 10px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "13px",
                     fontFamily: "inherit",
                     boxSizing: "border-box",
                   }}
                  />
                </div>
              </div>

              {/* Help Item */}
               <div
                 style={{
                   display: "grid",
                   gap: "8px",
                   gridTemplateColumns: "1fr 1fr",
                   width: "100%",
                   boxSizing: "border-box",
                   minWidth: 0
                 }}
               >
                 <div style={{ minWidth: 0, overflow: "hidden" }}>
                   <label
                    htmlFor="help-title"
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#555",
                    }}
                  >
                    Help Title
                  </label>
                  <input
                    id="help-title"
                    type="text"
                    value={content.menuItems.help.title}
                    onChange={(e) =>
                      updateContent("menuItems.help.title", e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "6px 10px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "13px",
                     fontFamily: "inherit",
                     boxSizing: "border-box",
                   }}
                  />
                </div>
                 <div style={{ minWidth: 0, overflow: "hidden" }}>
                   <label
                    htmlFor="help-description"
                    style={{
                      display: "block",
                      marginBottom: "4px",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#555",
                    }}
                  >
                    Help Description
                  </label>
                  <input
                    id="help-description"
                    type="text"
                    value={content.menuItems.help.description}
                    onChange={(e) =>
                      updateContent(
                        "menuItems.help.description",
                        e.target.value
                      )
                    }
                    style={{
                      width: "100%",
                      padding: "6px 10px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "13px",
                     fontFamily: "inherit",
                     boxSizing: "border-box",
                   }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div
            style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}
          >
            <button
              type="button"
              onClick={() => {
                const defaultContent: AppContent = {
                  welcomeTitle: "Welcome",
                  welcomeSubtitle: "React Native Paper • Preview",
                  welcomeDescription:
                    "This is a simple home screen preview rendered with React Native Paper components (Card, List, FAB) inside a device frame.",
                  menuItems: {
                    profile: {
                      title: "Profile",
                      description: "View your profile",
                    },
                    settings: {
                      title: "Settings",
                      description: "Adjust preferences",
                    },
                    help: { title: "Help", description: "Get support" },
                  },
                };
                onContentChange(defaultContent);
              }}
              style={{
                padding: "8px 16px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                backgroundColor: "#f8f9fa",
                color: "#666",
                cursor: "pointer",
                fontSize: "13px",
                     fontFamily: "inherit",
                     boxSizing: "border-box",
                   }}
            >
              Reset to Default
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
