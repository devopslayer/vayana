# 🧳 Itinerary PDF Generator (React + @react-pdf/renderer)

A modern **React.js** application to create and preview travel
itineraries as downloadable **PDF documents**.\
This project is built using **Vite**, **Bootstrap**, and
**@react-pdf/renderer** for professional PDF rendering.

------------------------------------------------------------------------

## 🚀 Features

-   Dynamic **Itinerary Builder Form** with day-wise, hotel, and payment
    plan inputs\
-   **Live PDF Preview** using `@react-pdf/renderer`\
-   **Downloadable PDF** with auto-generated layout\
-   Clean, responsive UI built with **Bootstrap 5**\
-   Local draft saving using **localStorage**\
-   Professional placeholders and fallback data for all missing inputs\
-   Fixed footer on every PDF page, header on first page only

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   React + Vite\
-   Bootstrap 5\
-   @react-pdf/renderer\
-   HTML5 + CSS3

------------------------------------------------------------------------

## 📦 Setup Instructions

``` bash
# Clone this repository
git clone https://github.com/yourusername/itinerary-pdf-generator.git

# Navigate into the project directory
cd itinerary-pdf-generator

# Install dependencies
npm install

# Start development server
npm run dev
```

------------------------------------------------------------------------

## 🧩 Folder Structure

    src/
     ├─ components/
     │   ├─ form/ItineraryForm.jsx
     │   ├─ preview/ItineraryPreviewModal.jsx
     │   └─ pdf/
     │       ├─ ItineraryPDF.jsx
     │       ├─ HeaderPDF.jsx
     │       ├─ FooterPDF.jsx
     │       └─ PDFStyles.js
     ├─ utils/
     │   └─ sampleData.js
     ├─ App.jsx
     └─ main.jsx

------------------------------------------------------------------------

## 🧠 Usage

1.  Fill in trip details in the **Itinerary Form**.\
2.  Click **Preview Itinerary** to view your formatted PDF.\
3.  Download the PDF directly or edit details as needed.\
4.  Use **Save Draft** to store your progress locally.

------------------------------------------------------------------------

**Author:** \[Anurag Dabbiru\]\
**Built with ❤️ using React & @react-pdf/renderer**
