import React, { useState } from "react";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import ItineraryForm from "./components/form/ItineraryForm";
import "./App.css";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function toggleSidebar() {
    setSidebarOpen((prev) => !prev);
  }

  return (
    <div className="app-root d-flex">
      <Header onToggleSidebar={toggleSidebar} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className={`main-content ${sidebarOpen ? "no-scroll" : ""}`}>
        <div className="app-container">
          <div className="mb-3">
            <h2 className="page-title">Itinerary Builder</h2>
            <p className="text-muted small">
              Build multi-day travel itineraries and export them to PDF.
            </p>
          </div>

          <div className="card-surface">
            <ItineraryForm />
          </div>
        </div>
      </main>
    </div>
  );
}
