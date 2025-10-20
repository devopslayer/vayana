import React, { useEffect } from "react";
import "./Sidebar.css";

export default function Sidebar({ open, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && open) onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  return (
    <>
      <div
        className={`sidebar-overlay ${open ? "visible" : ""}`}
        onClick={onClose}
        aria-hidden={!open}
      />

      <aside
        className={`sidebar-drawer ${open ? "open" : ""}`}
        aria-hidden={!open}
      >
        <nav className="sidebar-nav">
          <div className="mb-3">
            <div className="small text-uppercase text-muted">Features</div>
          </div>

          <a
            className="nav-link d-flex align-items-center"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              className="me-2"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 13h8V3H3v10zM3 21h8v-6H3v6zM13 21h8V11h-8v10zM13 3v6h8V3h-8z"
                fill="currentColor"
              />
            </svg>
            Itinerary Builder
          </a>

          <hr />

          <div className="mt-2">
            <div className="small text-muted mb-2">Account</div>
            <a
              className="nav-link"
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              Profile
            </a>
            <a
              className="nav-link"
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              Settings
            </a>
          </div>
        </nav>
      </aside>
    </>
  );
}
