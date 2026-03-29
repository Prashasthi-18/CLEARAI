# ClearAI — AI-Powered Customs Clearance Platform

A frontend prototype demonstrating an AI-powered customs document analysis and declaration auto-fill platform.

## What It Does

1. **Upload** — Drag and drop shipping documents (Invoice, Bill of Lading, Packing List)
2. **Analyze** — AI extracts all fields, cross-references documents, detects fraud signals
3. **Results** — Risk score (0–100) with CLEAR / NEEDS REVIEW / RISKY verdict and flagged issues
4. **Declaration** — Auto-filled customs form ready to download or submit

## Tech Stack

- React 18
- Vite
- CSS Modules

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/clearai.git

# Navigate into the project
cd clearai

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## Project Structure

```
clearai/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx          # Entry point
│   ├── App.jsx           # Root component + page routing
│   ├── index.css         # Global styles + CSS variables
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Navbar.module.css
│   └── pages/
│       ├── UploadPage.jsx
│       ├── UploadPage.module.css
│       ├── AnalyzingPage.jsx
│       ├── AnalyzingPage.module.css
│       ├── ResultsPage.jsx
│       ├── ResultsPage.module.css
│       ├── FormPage.jsx
│       ├── FormPage.module.css
│       ├── SuccessPage.jsx
│       └── SuccessPage.module.css
```

## Future Additions (Production Version)

- Backend: Python + FastAPI
- OCR: AWS Textract
- AI: Claude / GPT-4 API for real document analysis
- Database: PostgreSQL
- Auth: JWT-based login
- Real PDF form generation

## Built For

DP World Hackathon — AI-Powered Customs Clearance Track
