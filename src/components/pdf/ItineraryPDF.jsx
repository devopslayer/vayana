import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import HeaderPDF from "./HeaderPDF";
import FooterPDF from "./FooterPDF";

const PRIMARY = "#0097A7";
const BORDER = "#e6eef0";
const EM_DASH = "—";

const styles = StyleSheet.create({
  page: {
    paddingTop: 60,
    paddingBottom: 90,
    paddingHorizontal: 38,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#222",
    backgroundColor: "#fff",
    position: "relative",
  },

  heroContainer: {
    marginTop: 12,
    borderRadius: 10,
    alignItems: "center",
    textAlign: "center",
    backgroundColor: PRIMARY,
    color: "#fff",
    paddingVertical: 22,
    paddingHorizontal: 14,
  },
  heroGreeting: { fontSize: 11, fontWeight: 600, marginBottom: 4 },
  heroTitle: { fontSize: 18, fontWeight: 800, marginBottom: 4 },
  heroSub: { fontSize: 10, marginBottom: 6 },
  heroCaption: { fontSize: 9, color: "rgba(255,255,255,0.9)" },

  overviewCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginTop: 10,
    gap: 6,
  },
  overviewCol: { flex: 1, alignItems: "center" },
  overviewLabel: {
    fontSize: 8.5,
    color: "#6b6b6b",
    textTransform: "uppercase",
    fontWeight: 600,
  },
  overviewValue: { fontSize: 10, fontWeight: 700, color: "#222", marginTop: 4 },

  sectionTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: PRIMARY,
    marginTop: 10,
  },
  table: {
    width: "100%",
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 6,
    marginTop: 6,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    borderBottomWidth: 1,
    borderColor: BORDER,
  },
  tableHeaderCell: {
    flex: 1,
    padding: 6,
    fontSize: 9,
    fontWeight: 700,
    color: "#555",
    textAlign: "center",
  },
  tableRow: { flexDirection: "row", borderBottomWidth: 1, borderColor: BORDER },
  tableCell: { flex: 1, padding: 6, fontSize: 9, textAlign: "center" },
  noteText: { fontSize: 8, color: "#666", marginTop: 6, lineHeight: 1.3 },
  footerFixed: { position: "absolute", left: 38, right: 38, bottom: 20 },
});

function safeText(value, opts = {}) {
  const { tableMode = false, alt = "Not provided" } = opts;
  if (!value || (typeof value === "string" && !value.trim())) {
    return tableMode ? EM_DASH : alt;
  }
  return String(value);
}
function safeArray(arr) {
  return Array.isArray(arr) ? arr : [];
}

export default function ItineraryPDF({ data = {} }) {
  const user = safeText(data.userName || data.user || "", { alt: "Traveler" });
  const tripTitle = safeText(data.tripTitle || "", { alt: "Your Trip Title" });
  const duration = safeText(data.duration || "", { alt: "Duration TBD" });

  const overview = data.overview || {
    "Departure From": data.departureFrom || "",
    Departure: data.startDate || "",
    Arrival: data.endDate || "",
    Destination: data.destination || "",
    "No. Of Travellers": data.travelers || "",
  };

  const hotels = safeArray(data.hotels);
  const importantNotes = safeArray(data.importantNotes);
  const scope = safeArray(data.scope);
  const inclusionsList = safeArray(data.inclusionsList || data.inclusions);
  const activityList = safeArray(data.activityList);
  const payments = safeArray(data.payments);

  return (
    <Document>
      <Page size="A4" style={styles.page} wrap>
        <HeaderPDF />

        <View style={styles.heroContainer}>
          <Text style={styles.heroGreeting}>Hi, {user}!</Text>
          <Text style={styles.heroTitle}>{tripTitle}</Text>
          <Text style={styles.heroSub}>{duration}</Text>
          <Text style={styles.heroCaption}>
            Flights • Hotels • Transfers • Activities
          </Text>
        </View>

        <View style={styles.overviewCard}>
          {Object.entries(overview).map(([label, value], i) => (
            <View key={i} style={styles.overviewCol}>
              <Text style={styles.overviewLabel}>{label}</Text>
              <Text style={styles.overviewValue}>
                {safeText(value, { tableMode: true })}
              </Text>
            </View>
          ))}
        </View>

        <View style={{ marginTop: 8 }}>
          <Text style={styles.sectionTitle}>Flight Summary</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              {["Date", "Flight", "From", "To", "Remarks"].map((h) => (
                <Text key={h} style={styles.tableHeaderCell}>
                  {h}
                </Text>
              ))}
            </View>
            <View style={styles.tableRow}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Text key={i} style={styles.tableCell}>
                  {EM_DASH}
                </Text>
              ))}
            </View>
          </View>
        </View>

        <View style={{ marginTop: 8 }}>
          <Text style={styles.sectionTitle}>Hotel Bookings</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              {["City", "Check In", "Check Out", "Nights", "Hotel Name"].map(
                (h) => (
                  <Text key={h} style={styles.tableHeaderCell}>
                    {h}
                  </Text>
                )
              )}
            </View>
            {hotels.length === 0 ? (
              <View style={styles.tableRow}>
                {Array.from({ length: 5 }).map((_, ci) => (
                  <Text key={ci} style={styles.tableCell}>
                    {EM_DASH}
                  </Text>
                ))}
              </View>
            ) : (
              hotels.map((h, i) => (
                <View key={i} style={styles.tableRow}>
                  <Text style={styles.tableCell}>
                    {safeText(h.city, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(h.checkin, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(h.checkout, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(h.nights, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(h.name, { tableMode: true })}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={{ marginTop: 8 }}>
          <Text style={styles.sectionTitle}>Important Notes</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={styles.tableHeaderCell}>#</Text>
              <Text style={styles.tableHeaderCell}>Details</Text>
            </View>
            {importantNotes.length === 0 ? (
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>{EM_DASH}</Text>
                <Text style={styles.tableCell}>{EM_DASH}</Text>
              </View>
            ) : (
              importantNotes.map((n, i) => (
                <View key={i} style={styles.tableRow}>
                  <Text style={styles.tableCell}>{i + 1}</Text>
                  <Text style={styles.tableCell}>
                    {safeText(n, { tableMode: true })}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={{ marginTop: 8 }}>
          <Text style={styles.sectionTitle}>Scope of Service</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={styles.tableHeaderCell}>Service</Text>
              <Text style={styles.tableHeaderCell}>Details</Text>
            </View>
            {scope.length === 0 ? (
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>{EM_DASH}</Text>
                <Text style={styles.tableCell}>{EM_DASH}</Text>
              </View>
            ) : (
              scope.map((s, i) => (
                <View key={i} style={styles.tableRow}>
                  <Text style={styles.tableCell}>{i + 1}</Text>
                  <Text style={styles.tableCell}>
                    {safeText(s, { tableMode: true })}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={{ marginTop: 8 }}>
          <Text style={styles.sectionTitle}>Inclusion Summary</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              {["Category", "Count", "Details", "Status / Comments"].map(
                (h) => (
                  <Text key={h} style={styles.tableHeaderCell}>
                    {h}
                  </Text>
                )
              )}
            </View>
            {inclusionsList.length === 0 ? (
              <View style={styles.tableRow}>
                {Array.from({ length: 4 }).map((_, ci) => (
                  <Text key={ci} style={styles.tableCell}>
                    {EM_DASH}
                  </Text>
                ))}
              </View>
            ) : (
              inclusionsList.map((inc, i) => (
                <View key={i} style={styles.tableRow}>
                  <Text style={styles.tableCell}>
                    {safeText(inc.category || inc, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(inc.count, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(inc.details, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(inc.status, { tableMode: true })}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={{ marginTop: 8 }}>
          <Text style={styles.sectionTitle}>Activity Table</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              {["City", "Activity", "Type", "Time Required"].map((h) => (
                <Text key={h} style={styles.tableHeaderCell}>
                  {h}
                </Text>
              ))}
            </View>
            {activityList.length === 0 ? (
              <View style={styles.tableRow}>
                {Array.from({ length: 4 }).map((_, ci) => (
                  <Text key={ci} style={styles.tableCell}>
                    {EM_DASH}
                  </Text>
                ))}
              </View>
            ) : (
              activityList.map((a, i) => (
                <View key={i} style={styles.tableRow}>
                  <Text style={styles.tableCell}>
                    {safeText(a.city, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(a.activity, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(a.type, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(a.time, { tableMode: true })}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={{ marginTop: 8 }}>
          <Text style={styles.sectionTitle}>Payment Plan</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              {["Installment", "Amount", "Status"].map((h) => (
                <Text key={h} style={styles.tableHeaderCell}>
                  {h}
                </Text>
              ))}
            </View>
            {payments.length === 0 ? (
              <View style={styles.tableRow}>
                {Array.from({ length: 3 }).map((_, ci) => (
                  <Text key={ci} style={styles.tableCell}>
                    {EM_DASH}
                  </Text>
                ))}
              </View>
            ) : (
              payments.map((p, i) => (
                <View key={i} style={styles.tableRow}>
                  <Text style={styles.tableCell}>{`Installment ${i + 1}`}</Text>
                  <Text style={styles.tableCell}>
                    {safeText(p.amount, { tableMode: true })}
                  </Text>
                  <Text style={styles.tableCell}>
                    {safeText(p.status, { tableMode: true })}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={styles.footerFixed} fixed>
          <FooterPDF />
        </View>
      </Page>
    </Document>
  );
}
