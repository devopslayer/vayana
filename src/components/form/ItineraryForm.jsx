import React, { useState, useEffect } from "react";
import "./ItineraryForm.css";
import ItineraryPreviewModal from "../preview/ItineraryPreviewModal";

export default function ItineraryForm() {
  let savedDraft = {};
  try {
    const draft = localStorage.getItem("vayanaDraft");
    if (draft) savedDraft = JSON.parse(draft);
  } catch (err) {
    console.warn("Invalid draft found, clearing...", err);
    localStorage.removeItem("vayanaDraft");
  }

  const defaultForm = {
    userName: "",
    tripTitle: "",
    startDate: "",
    endDate: "",
    travelers: "",
    days: [
      {
        title: "",
        morning: "",
        afternoon: "",
        evening: "",
        transport: "",
        image: "",
      },
    ],
    hotels: [
      {
        city: "",
        checkin: "",
        checkout: "",
        nights: "",
        name: "",
      },
    ],
    flights: [
      {
        date: "",
        name: "",
        code: "",
        from: "",
        to: "",
      },
    ],
    payments: [{ amount: "", status: "" }],
    inclusions: "",
    exclusions: "",
  };

  const [form, setForm] = useState({ ...defaultForm, ...savedDraft });
  const [previewOpen, setPreviewOpen] = useState(false);

  function updateField(path, value) {
    setForm((prev) => {
      const copy = structuredClone(prev);
      const keys = path.split(".");
      let cur = copy;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!cur[keys[i]]) cur[keys[i]] = {};
        cur = cur[keys[i]];
      }
      cur[keys[keys.length - 1]] = value;
      return copy;
    });
  }

  function addDay() {
    setForm((prev) => ({
      ...prev,
      days: [
        ...(prev.days || []),
        {
          title: "",
          morning: "",
          afternoon: "",
          evening: "",
          transport: "",
          image: "",
        },
      ],
    }));
  }

  function removeDay(i) {
    setForm((prev) => ({
      ...prev,
      days: (prev.days || []).filter((_, idx) => idx !== i),
    }));
  }

  function updateDay(i, key, value) {
    setForm((prev) => {
      const copy = structuredClone(prev);
      if (!Array.isArray(copy.days)) copy.days = [];
      if (!copy.days[i]) copy.days[i] = {};
      copy.days[i][key] = value;
      return copy;
    });
  }

  function addPayment() {
    setForm((prev) => ({
      ...prev,
      payments: [...(prev.payments || []), { amount: "", status: "" }],
    }));
  }

  function updatePayment(i, key, value) {
    setForm((prev) => {
      const copy = structuredClone(prev);
      if (!Array.isArray(copy.payments)) copy.payments = [];
      if (!copy.payments[i]) copy.payments[i] = {};
      copy.payments[i][key] = value;
      return copy;
    });
  }

  function removePayment(i) {
    setForm((prev) => ({
      ...prev,
      payments: (prev.payments || []).filter((_, idx) => idx !== i),
    }));
  }

  const canPreview =
    (form.userName || "").trim() &&
    (form.tripTitle || "").trim() &&
    form.startDate &&
    form.endDate &&
    form.travelers &&
    (form.days || []).length > 0 &&
    (form.hotels || []).length > 0;

  useEffect(() => {
    try {
      localStorage.setItem("vayanaDraft", JSON.stringify(form));
    } catch (err) {
      console.error("Failed to save draft", err);
    }
  }, [form]);

  return (
    <>
      <div className="itinerary-form container py-4">
        <h5 className="mb-3 fw-bold text-primary">Travel Itinerary Builder</h5>

        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            className="form-control"
            placeholder="Eg. Rahul Sharma"
            value={form.userName || ""}
            onChange={(e) => updateField("userName", e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Trip Title</label>
          <input
            className="form-control"
            placeholder="Eg. Singapore Family Vacation"
            value={form.tripTitle || ""}
            onChange={(e) => updateField("tripTitle", e.target.value)}
          />
        </div>

        <div className="row g-2 mb-3">
          <div className="col-md-6">
            <label className="form-label">Start Date</label>
            <input
              type="date"
              className="form-control"
              value={form.startDate || ""}
              onChange={(e) => updateField("startDate", e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">End Date</label>
            <input
              type="date"
              className="form-control"
              value={form.endDate || ""}
              onChange={(e) => updateField("endDate", e.target.value)}
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Number of Travellers</label>
          <input
            type="number"
            className="form-control"
            placeholder="Eg. 4"
            min="1"
            value={form.travelers || ""}
            onChange={(e) => updateField("travelers", Number(e.target.value))}
          />
        </div>

        <div className="mb-4">
          <h6 className="fw-bold text-secondary mb-2">Flight Summary</h6>
          {(form.flights || []).map((f, i) => (
            <div className="card card-body mb-2" key={i}>
              <div className="row g-2">
                <div className="col-md-3">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={f.date || ""}
                    onChange={(e) =>
                      updateField(`flights.${i}.date`, e.target.value)
                    }
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Flight Name</label>
                  <input
                    className="form-control"
                    placeholder="Eg. Air India"
                    value={f.name || ""}
                    onChange={(e) =>
                      updateField(`flights.${i}.name`, e.target.value)
                    }
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Code</label>
                  <input
                    className="form-control"
                    placeholder="Eg. AI-123"
                    value={f.code || ""}
                    onChange={(e) =>
                      updateField(`flights.${i}.code`, e.target.value)
                    }
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label">From</label>
                  <input
                    className="form-control"
                    placeholder="Eg. Delhi (DEL)"
                    value={f.from || ""}
                    onChange={(e) =>
                      updateField(`flights.${i}.from`, e.target.value)
                    }
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label">To</label>
                  <input
                    className="form-control"
                    placeholder="Eg. Singapore (SIN)"
                    value={f.to || ""}
                    onChange={(e) =>
                      updateField(`flights.${i}.to`, e.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <h6 className="fw-bold text-secondary mb-2">Hotel Bookings</h6>
          {(form.hotels || []).map((h, i) => (
            <div className="card card-body mb-2" key={i}>
              <div className="row g-2">
                <div className="col-md-3">
                  <label className="form-label">City</label>
                  <input
                    className="form-control"
                    placeholder="Eg. Singapore"
                    value={h.city || ""}
                    onChange={(e) =>
                      updateField(`hotels.${i}.city`, e.target.value)
                    }
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Check-in</label>
                  <input
                    type="date"
                    className="form-control"
                    value={h.checkin || ""}
                    onChange={(e) =>
                      updateField(`hotels.${i}.checkin`, e.target.value)
                    }
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Check-out</label>
                  <input
                    type="date"
                    className="form-control"
                    value={h.checkout || ""}
                    onChange={(e) =>
                      updateField(`hotels.${i}.checkout`, e.target.value)
                    }
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Hotel Name</label>
                  <input
                    className="form-control"
                    placeholder="Eg. Marina Bay Sands"
                    value={h.name || ""}
                    onChange={(e) =>
                      updateField(`hotels.${i}.name`, e.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <h6 className="fw-bold text-secondary mb-2">Day-wise Itinerary</h6>
          {(form.days || []).map((d, i) => (
            <div className="card card-body mb-2" key={i}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div className="fw-bold">Day {i + 1}</div>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => removeDay(i)}
                >
                  Remove
                </button>
              </div>
              <input
                className="form-control mb-2"
                placeholder="Eg. Arrival & City Walk"
                value={d.title || ""}
                onChange={(e) => updateDay(i, "title", e.target.value)}
              />
              <div className="row g-2 mb-2">
                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Morning activities..."
                    value={d.morning || ""}
                    onChange={(e) => updateDay(i, "morning", e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Afternoon activities..."
                    value={d.afternoon || ""}
                    onChange={(e) => updateDay(i, "afternoon", e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Evening activities..."
                    value={d.evening || ""}
                    onChange={(e) => updateDay(i, "evening", e.target.value)}
                  />
                </div>
              </div>
              <input
                className="form-control mb-2"
                placeholder="Eg. Flight / Private transfer"
                value={d.transport || ""}
                onChange={(e) => updateDay(i, "transport", e.target.value)}
              />
              <input
                className="form-control"
                placeholder="Image URL (optional)"
                value={d.image || ""}
                onChange={(e) => updateDay(i, "image", e.target.value)}
              />
            </div>
          ))}
          <button className="btn btn-sm btn-outline-primary" onClick={addDay}>
            + Add Day
          </button>
        </div>

        <div className="mb-4">
          <h6 className="fw-bold text-secondary mb-2">Payment Plan</h6>
          {(form.payments || []).map((p, i) => (
            <div className="row g-2 align-items-end mb-2" key={i}>
              <div className="col-md-5">
                <label className="form-label">Amount</label>
                <input
                  className="form-control"
                  placeholder="Eg. ₹50,000"
                  value={p.amount || ""}
                  onChange={(e) => updatePayment(i, "amount", e.target.value)}
                />
              </div>
              <div className="col-md-5">
                <label className="form-label">Status</label>
                <input
                  className="form-control"
                  placeholder="Eg. Paid / Pending / Upcoming"
                  value={p.status || ""}
                  onChange={(e) => updatePayment(i, "status", e.target.value)}
                />
              </div>
              <div className="col-md-2">
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => removePayment(i)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={addPayment}
          >
            + Add Installment
          </button>
        </div>

        <div className="mb-3">
          <label className="form-label">Inclusions</label>
          <textarea
            rows="3"
            className="form-control"
            placeholder="Eg. Accommodation, Transfers, Breakfast"
            value={form.inclusions || ""}
            onChange={(e) => updateField("inclusions", e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="form-label">Exclusions</label>
          <textarea
            rows="3"
            className="form-control"
            placeholder="Eg. Airfare, Visa, Personal expenses"
            value={form.exclusions || ""}
            onChange={(e) => updateField("exclusions", e.target.value)}
          />
        </div>

        <div className="d-flex justify-content-end gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={() => {
              localStorage.setItem("vayanaDraft", JSON.stringify(form));
              alert("Draft saved successfully.");
            }}
          >
            Save Draft
          </button>
          <button
            className="btn btn-primary"
            disabled={!canPreview}
            onClick={() => setPreviewOpen(true)}
          >
            Preview Itinerary
          </button>
        </div>
      </div>

      <ItineraryPreviewModal
        show={previewOpen}
        onClose={() => setPreviewOpen(false)}
        data={form}
      />
    </>
  );
}
