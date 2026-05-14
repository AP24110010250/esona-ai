# Esona AI Chatbot

Esona AI is a comprehensive web application featuring an intelligent AI chatbot, voice/data recording capabilities, report generation, personalized suggestions, and history tracking. Built with a modern tech stack, the platform leverages Supabase for backend services and a custom Node.js proxy server for secure OpenAI integration.

## 🚀 Features

- **AI Chatbot**: Intelligent conversational agent powered by OpenAI.
- **Recording Hub**: Dedicated interface for recording information and voice data.
- **Dynamic Reports**: Automatically generate and view comprehensive reports.
- **Personalized Suggestions**: Smart recommendations based on user data.
- **History Tracking**: Keep track of previous sessions and interactions securely.
- **Authentication & Database**: Powered by Supabase for reliable user management and data storage.

## 🛠️ Tech Stack

### Frontend
- **React 18** & **TypeScript**: Robust and type-safe UI development.
- **Vite**: Blazing fast frontend build tool.
- **Tailwind CSS**: Utility-first CSS framework for beautiful, responsive designs.
- **Lucide React**: Beautiful, consistent icon set.
- **Supabase Client**: Seamless integration with Supabase services.

### Backend (Proxy Server)
- **Node.js** & **Express**: Fast and minimal web framework.
- **OpenAI Integration**: Securely proxies requests to OpenAI API.
- **node-fetch** & **CORS**: Handles external API requests securely.

## 📂 Project Structure

```text
esona AI -4-chatbot/
├── server/                 # Express proxy server for OpenAI
│   ├── server.js           # Main server entry point
│   └── package.json        # Backend dependencies
├── src/                    # React Frontend
│   ├── components/         # Page components (Home, ChatBot, Record, Report, etc.)
│   ├── lib/                # Supabase configuration and shared libraries
│   ├── App.tsx             # Main React component
│   └── main.tsx            # Application entry point
├── tailwind.config.js      # Tailwind CSS configuration
├── vite.config.ts          # Vite bundler configuration
└── package.json            # Frontend dependencies
```

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A [Supabase](https://supabase.com/) project
- An [OpenAI](https://openai.com/) API Key

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AP24110010250/esona-ai.git
   cd esona-ai
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Install backend dependencies:**
   ```bash
   cd server
   npm install
   cd ..
   ```

### Environment Variables

1. **Frontend Setup**: 
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

2. **Backend Setup**:
   Create a `.env` file inside the `server/` directory and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_openai_api_key
   PORT=3000 # Or any port your proxy runs on
   ```

### Running the Application

**Start the proxy server:**
```bash
cd server
npm run dev
```

**Start the frontend development server:**
Open a new terminal window in the project root and run:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📝 License
This project is licensed under the ISC License.
