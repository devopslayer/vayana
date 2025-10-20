import React from "react";
import { Modal } from "react-bootstrap";
import "./ItineraryPreviewModal.css";
import { PDFViewer, pdf } from "@react-pdf/renderer";
import ItineraryPDF from "../pdf/ItineraryPDF";

export default function ItineraryPreviewModal({ show, onClose, data }) {
  async function handleDownload() {
    try {
      const blob = await pdf(<ItineraryPDF data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${data.tripTitle || "itinerary"}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Failed to generate PDF. Please try again.");
    }
  }

  return (
    <Modal
      size="xl"
      show={show}
      onHide={onClose}
      centered
      dialogClassName="preview-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>Preview Itinerary</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="pdf-preview-wrapper" style={{ height: "85vh" }}>
          <PDFViewer style={{ width: "100%", height: "100%" }}>
            <ItineraryPDF data={data} />
          </PDFViewer>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-outline-secondary" onClick={onClose}>
          Close
        </button>
        <button className="btn btn-primary" onClick={handleDownload}>
          Download PDF
        </button>
      </Modal.Footer>
    </Modal>
  );
}
