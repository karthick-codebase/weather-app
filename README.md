# Weather App

A modern weather application built with React and Vite, featuring real-time weather data and intuitive UI.

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **ESLint** - Code linting

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/karthick-codebase/weather-app.git
cd weather-app
```

2. Install dependencies:

```bash
npm install
```

3. **Environment Variables Setup**

Create a `.env.local` file in the root directory with the following variables:

```
VITE_API_KEY=your_api_key_here
VITE_API_BASE_URL=https://api.example.com
```

**Note:** The `.env` file is excluded from version control for security reasons. You must create your own `.env.local` file locally with your API credentials.

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

### Linting

Run ESLint:

```bash
npm run lint
```
