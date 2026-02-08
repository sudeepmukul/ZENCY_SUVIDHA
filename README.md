# SUVIDHA - Smart Urban Virtual Interactive Digital Helpdesk Assistant

![React](https://img.shields.io/badge/React-19.2-blue)
![Vite](https://img.shields.io/badge/Vite-7.2-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1-cyan)
![License](https://img.shields.io/badge/License-MIT-green)

SUVIDHA is an AI-powered kiosk application designed to help Indian citizens access government civic utility services digitally. Built with React, Vite, and powered by Google's Gemini AI.

## 🌟 Features

- **🤖 AI-Powered Chat Interface** - Natural language interaction using Gemini 2.0 Flash
- **🌐 Multilingual Support** - English, Hinglish (Hindi-English mix), and Tenglish (Telugu-English mix)
- **🎤 Voice Input** - Speech recognition for hands-free interaction
- **⚡ Utility Services**
  - Electricity - New connections, bill payments, outage reports
  - Water Supply - Connections, bill payments, complaints
  - Gas Distribution - PNG connections, cylinder refills
  - Waste Management - Pickup scheduling, bulk waste

## 📸 Screenshots

*Coming soon*

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/sudeepmukul/ZENCY_SUVIDHA.git

# Navigate to project directory
cd ZENCY_SUVIDHA/suvidhandesk

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠️ Tech Stack

- **Frontend**: React 19.2
- **Build Tool**: Vite 7.2
- **Styling**: TailwindCSS 4.1
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM 7.13
- **AI**: Google Gemini 2.0 Flash API

## 📁 Project Structure

```
suvidhandesk/
├── src/
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Entry point
│   ├── index.css            # Global styles
│   ├── services/
│   │   └── geminiService.js # Gemini AI integration
│   ├── pages/               # Page components
│   ├── layouts/             # Layout components
│   └── data/                # Static data
├── public/                  # Static assets
├── index.html              # HTML template
└── vite.config.js          # Vite configuration
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the `suvidhandesk` directory:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

> ⚠️ **Note**: Never commit API keys to version control. Use environment variables for sensitive data.

## 🎨 Features Overview

### Language Support
- **English** - Standard English responses
- **Hinglish** - Hindi-English mix using Roman script (e.g., "Aapka new connection ke liye application submit ho gaya hai")
- **Tenglish** - Telugu-English mix using Roman script (e.g., "Mee new connection kosam application submit ayyindi")

### Quick Actions
- New Connection / Naya Connection / Kotha Connection
- Pay Bill / Bill Payment
- File Complaint / Complaint Karein / Complaint Cheyandi
- Track Status / Status Check

### Responsive Design
- Collapsible sidebar for mobile devices
- Dark/Light mode toggle
- Online/Offline status indicator

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Powered by [C-DAC](https://www.cdac.in/)
- Built for Smart City initiatives in India
- AI powered by [Google Gemini](https://deepmind.google/technologies/gemini/)

---

**Made with ❤️ for Digital India**
