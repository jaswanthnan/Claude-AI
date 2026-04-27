# Gemini AI Chat Assistant

A full-stack web application featuring a modern AI chat interface. This project connects a React frontend with an Express backend to interact with Google's Gemini AI model.

## 🚀 Features

- **Modern UI**: Sleek, responsive design with a dark theme and glassmorphism effects.
- **AI Integration**: Powered by Google Gemini AI for intelligent responses.
- **Real-time Interaction**: Instant AI feedback with a clean loading state.
- **Full-stack Architecture**: Clean separation of frontend (React) and backend (Express).

## 🛠️ Technologies Used

### Frontend
- **React**: Modern functional components and hooks.
- **Vite**: Ultra-fast frontend build tool.
- **Axios**: For making HTTP requests to the backend.
- **Vanilla CSS**: Custom styling with premium aesthetics.

### Backend
- **Node.js & Express**: Robust server-side framework.
- **Google Generative AI SDK**: Direct integration with Gemini AI.
- **Dotenv**: Environment variable management.
- **CORS**: Cross-Origin Resource Sharing enabled for frontend communication.

## 📋 Prerequisites

Before running the project, ensure you have:
- [Node.js](https://nodejs.org/) installed.
- A **Gemini API Key**. You can get one from the [Google AI Studio](https://aistudio.google.com/).

## ⚙️ Installation & Setup

### 1. Clone or Download the Project
Navigate to the project root directory:
```bash
cd "Claude AI Basics"
```

### 2. Backend Setup
1. Move into the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` folder and add your API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   PORT=5000
   ```

### 3. Frontend Setup
1. Open a new terminal and move into the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## 🚀 Running the Project

### Start the Backend
In the `server` directory:
```bash
npm run dev
```
The server will start at `http://localhost:5000`.

### Start the Frontend
In the `client` directory:
```bash
npm run dev
```
Open your browser and navigate to the local Vite URL (usually `http://localhost:5173`).

## 📁 Project Structure

```text
Claude AI Basics/
├── client/                # React Frontend
│   ├── src/
│   │   ├── components/    # UI Components
│   │   ├── App.jsx        # Main Component
│   │   └── App.css        # Styles
│   └── package.json
└── server/                # Express Backend
    ├── server.js          # API Routes & AI Logic
    ├── .env               # Configuration
    └── package.json
```

## 📄 License
This project is open-source and available under the ISC License.
