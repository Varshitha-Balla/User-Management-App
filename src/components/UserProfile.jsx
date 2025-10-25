import React, { useState } from "react";
import { User, Copy, Edit2 } from "lucide-react";
import BasicInfoTab from "./BasicInfoTab";
import EducationTab from "./EducationTab";
import ExperienceTab from "./ExperienceTab";

const UserProfile = ({ user, onBack }) => {
  const [activeTab, setActiveTab] = useState("basic");

  return (
    <div className="container py-4" style={{ maxWidth: "1200px" }}>
      <button
        className="btn btn-link text-decoration-none mb-3 p-0 fw-semibold"
        style={{ color: "#7B2FF7" }}
        onClick={onBack}
      >
        ← Back to Users
      </button>

      
      <div
        className="position-relative mb-4 p-4 rounded-4 shadow-sm border-0"
        style={{
          background: "linear-gradient(90deg, #F7F2FF 0%, #FFF 60%)", // Light purple to white background
          overflow: "hidden",
          height: "220px",
        }}
      >
        <svg
          viewBox="0 0 700 220" 
          preserveAspectRatio="none"
          className="position-absolute end-0 top-0 h-100" 
          style={{ width: "800px", opacity: 0.9, zIndex: 0 }} 
        >
          <path
            d="M580,0 Q630,110 580,220" 
            stroke="#F5ECFF" 
            strokeWidth="2"
            fill="none"
          />
          
          <path
            d="M500,0 Q550,110 500,220" 
            stroke="#F5ECFF" 
            strokeWidth="2"
            fill="none"
          />
          
          <path
            d="M420,0 Q470,110 420,220" 
            stroke="#F5ECFF" 
            strokeWidth="2"
            fill="none"
          />
        </svg>

        <div className="d-flex align-items-center gap-4 position-relative h-100" style={{ zIndex: 1 }}>
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: "120px",
              height: "120px",
              backgroundColor: "rgba(123, 47, 247, 0.05)", 
              boxShadow: "0 0 0 8px #F7F2FF, 0 0 0 9px #EBE6F3",
              border: "1px solid #EBE6F3"
            }}
          >
            <User 
              size={50} 
              color="#7B2FF7" 
              strokeWidth={1.5}
            />
            
            
          </div>

          
          <div className="z-1">
            <h2 className="fw-semibold mb-2" style={{ color: "#222" }}>
              {user.name}
            </h2>
            <div className="d-flex align-items-center gap-2 text-muted mb-1">
              <span>{user.email}</span>
              <Copy size={16} style={{ cursor: "pointer" }} />
            </div>
            <div className="text-muted">{user.phone}</div>
          </div>
        </div>
      </div>

      
      <div className="d-flex gap-2 mb-4">
        <button
          className={`px-4 py-2 rounded-3 border-0 fw-medium ${
            activeTab === "basic" ? "text-white" : "text-secondary"
          }`}
          style={{
            backgroundColor:
              activeTab === "basic" ? "#7B2FF7" : "rgba(240,240,240,1)",
          }}
          onClick={() => setActiveTab("basic")}
        >
          Basic Info
        </button>

        <button
          className={`px-4 py-2 rounded-3 border-0 fw-medium ${
            activeTab === "education" ? "text-white" : "text-secondary"
          }`}
          style={{
            backgroundColor:
              activeTab === "education" ? "#7B2FF7" : "rgba(240,240,240,1)",
          }}
          onClick={() => setActiveTab("education")}
        >
          Education & Skills
        </button>

        <button
          className={`px-4 py-2 rounded-3 border-0 fw-medium ${
            activeTab === "experience" ? "text-white" : "text-secondary"
          }`}
          style={{
            backgroundColor:
              activeTab === "experience" ? "#7B2FF7" : "rgba(240,240,240,1)",
          }}
          onClick={() => setActiveTab("experience")}
        >
          Experience
        </button>
      </div>
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">
          {activeTab === "basic" && <BasicInfoTab />}
          {activeTab === "education" && <EducationTab />}
          {activeTab === "experience" && <ExperienceTab />}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;


