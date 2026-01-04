# NanoLink UI

A beautiful, modern single-page application (SPA) for the NanoLink URL shortener service.

## Features

- 🎨 Modern, responsive UI with gradient design
- ⚡ Fast and lightweight React application
- 📋 One-click copy to clipboard
- ✅ Real-time validation and error handling
- 🔄 Loading states and user feedback

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

## Configuration

The app expects your API to be available at `http://localhost:8018` by default. You can configure this by:

1. Creating a `.env` file in the root directory:
```
VITE_API_BASE_URL=http://your-api-url:port
```

2. Or modify the `API_BASE_URL` constant in `src/App.jsx`

## API Endpoint

The app expects your NanoLink generator service to have the following endpoint:

**POST** `/get-nano`

**Request Body:**
```json
{
  "longUrl": "https://example.com/very/long/url"
}
```

**Response:**
```json
{
  "shortUrl": "https://nanolink.io/abc123"
}
```

*Note: The app also supports alternative response formats like `short_url` or `url` fields.*

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

Build for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Preview Production Build

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
NanoLinkUI/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## Usage

1. Enter a long URL in the input field
2. Click "Shorten" button
3. Copy your short URL using the "Copy" button

Enjoy shortening your URLs! 🚀
