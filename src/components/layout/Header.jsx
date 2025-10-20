import React from "react";
import "./Header.css";

export default function Header({ onToggleSidebar }) {
  return (
    <header className="app-header d-flex align-items-center px-3" role="banner">
      <div className="container-fluid d-flex align-items-center justify-content-between p-0">
        <div className="d-flex align-items-center gap-2">
          <button
            className="burger-btn d-md-none btn btn-link"
            onClick={onToggleSidebar}
            aria-label="Toggle menu"
            title="Open menu"
          >
            <svg
              width="22"
              height="16"
              viewBox="0 0 22 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="22" height="2" rx="1" fill="currentColor" />
              <rect y="7" width="22" height="2" rx="1" fill="currentColor" />
              <rect y="14" width="22" height="2" rx="1" fill="currentColor" />
            </svg>
          </button>

          <div className="logo-wrap d-flex align-items-center">
            <span className="logo-mark" aria-hidden="true">
              ✦
            </span>
            <span className="logo-text">Vayana</span>
          </div>
        </div>

        <div className="d-flex align-items-center gap-2">
          <div className="d-none d-md-block text-muted small">
            Demo • Vigovia
          </div>
          <button className="btn btn-outline-secondary btn-sm">Help</button>
        </div>
      </div>
    </header>
  );
}
