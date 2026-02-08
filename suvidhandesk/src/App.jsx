import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot, User, Sparkles, ArrowUp, Menu, X, Mic, Search,
  Zap, RotateCcw, Sun, Moon, Globe, Package, FileText, MapPin,
  ChevronRight, CheckCircle, Clock, ChevronDown, Wifi, WifiOff
} from 'lucide-react';
import { sendToGemini, getWelcomeMessage, getQuickActions } from './services/geminiService';

// Services data with translations (Roman script for easy typing)
const services = [
  { id: 'electricity', name: { en: 'Electricity', hi: 'Bijli', te: 'Electricity' }, icon: '⚡', color: '#facc15' },
  { id: 'water', name: { en: 'Water', hi: 'Paani', te: 'Neellu' }, icon: '💧', color: '#3b82f6' },
  { id: 'gas', name: { en: 'Gas', hi: 'Gas', te: 'Gas' }, icon: '🔥', color: '#fb923c' },
  { id: 'waste', name: { en: 'Waste', hi: 'Kachra', te: 'Waste' }, icon: '♻️', color: '#4ade80' },
];

const languages = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hinglish', native: 'Hinglish' },
  { code: 'te', label: 'Tenglish', native: 'Tenglish' },
];

const quickActionIcons = {
  'New Connection': Package,
  'Pay Bill': FileText,
  'File Complaint': FileText,
  'Track Status': MapPin,
  'Naya Connection': Package,
  'Bill Payment': FileText,
  'Complaint Karein': FileText,
  'Status Check': MapPin,
  'Kotha Connection': Package,
  'Complaint Cheyandi': FileText,
};

// Generate unique ID
const generateId = () => `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// UI Labels by language (Roman script)
const uiLabels = {
  en: {
    selectService: 'Select Service',
    quickActions: 'Quick Actions',
    poweredBy: 'Powered by C-DAC',
    typeQuery: "Type your query... e.g., 'I want a new electricity connection'",
    assistant: 'SUVIDHA Assistant',
    tagline: 'Smart Urban Digital Helpdesk',
    newChat: 'New Chat',
    voiceInput: 'Voice Input',
    send: 'Send',
  },
  hi: {
    selectService: 'Service Select Karein',
    quickActions: 'Quick Actions',
    poweredBy: 'Powered by C-DAC',
    typeQuery: "Apna sawaal type karein... jaise, 'Mujhe naya bijli connection chahiye'",
    assistant: 'SUVIDHA Assistant',
    tagline: 'Smart Urban Digital Helpdesk',
    newChat: 'Nayi Chat',
    voiceInput: 'Voice Input',
    send: 'Bhejo',
  },
  te: {
    selectService: 'Service Select Cheyandi',
    quickActions: 'Quick Actions',
    poweredBy: 'Powered by C-DAC',
    typeQuery: "Mee question type cheyandi... ex., 'Naaku kotha electricity connection kavali'",
    assistant: 'SUVIDHA Assistant',
    tagline: 'Smart Urban Digital Helpdesk',
    newChat: 'Kotha Chat',
    voiceInput: 'Voice Input',
    send: 'Pampandi',
  },
};

// Status Timeline Component
const StatusTimeline = ({ status }) => (
  <div className="result-card">
    <div className="intent-badge" style={{ background: '#a855f7', color: 'white' }}>
      <Clock size={14} /> STATUS
    </div>
    <div className="data-grid">
      <div className="data-item">
        <span className="label">Reference ID</span>
        <span className="value" style={{ fontFamily: 'monospace' }}>{status.id}</span>
      </div>
      <div className="data-item">
        <span className="label">Service</span>
        <span className="value">{status.service}</span>
      </div>
      <div className="data-item">
        <span className="label">Status</span>
        <span className="value" style={{ color: '#4ade80', fontWeight: 800 }}>{status.status}</span>
      </div>
    </div>
    <div style={{ marginTop: '16px' }}>
      {status.steps.map((step, idx) => (
        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: '2px solid #000',
            background: step.done ? '#4ade80' : '#f3f4f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {step.done && <CheckCircle size={16} />}
          </div>
          <span style={{ fontWeight: step.done ? 700 : 500, opacity: step.done ? 1 : 0.5 }}>
            {step.label}
          </span>
        </div>
      ))}
    </div>
  </div>
);

// Action Buttons Component
const ActionButtons = ({ actions, onAction }) => (
  <div className="quick-action-grid" style={{ gridTemplateColumns: `repeat(${Math.min(actions.length, 2)}, 1fr)` }}>
    {actions.map((action, idx) => {
      const IconComponent = quickActionIcons[action] || ChevronRight;
      return (
        <button
          key={idx}
          className="quick-action-btn"
          onClick={() => onAction(action)}
          style={{ flexDirection: 'row', padding: '12px 16px', gap: '8px' }}
        >
          <IconComponent size={16} />
          <span>{action}</span>
        </button>
      );
    })}
  </div>
);

function App() {
  const [language, setLanguage] = useState('en');
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isListening, setIsListening] = useState(false);

  const chatEndRef = useRef(null);
  const langDropdownRef = useRef(null);

  // Initialize with welcome message
  useEffect(() => {
    setMessages([{
      id: generateId(),
      role: 'bot',
      text: getWelcomeMessage(language),
      actions: getQuickActions(language)
    }]);
  }, []);

  // Update welcome when language changes
  useEffect(() => {
    if (messages.length === 1 && messages[0].role === 'bot') {
      setMessages([{
        id: generateId(),
        role: 'bot',
        text: getWelcomeMessage(language),
        actions: getQuickActions(language)
      }]);
    }
  }, [language]);

  // Online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setShowLangDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDarkMode);
  }, [isDarkMode]);

  const labels = uiLabels[language] || uiLabels.en;

  const handleReset = () => {
    setMessages([{
      id: generateId(),
      role: 'bot',
      text: getWelcomeMessage(language),
      actions: getQuickActions(language)
    }]);
    setSelectedService(null);
  };

  const handleSend = async (messageText) => {
    const userMessage = messageText || input.trim();
    if (!userMessage || loading) return;

    setInput('');
    const userMsgId = generateId();
    setMessages(prev => [...prev, { id: userMsgId, role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      // Get only text history for API
      const history = messages
        .filter(m => m.text)
        .map(m => ({ role: m.role, text: m.text }));

      const response = await sendToGemini(
        userMessage,
        history,
        language,
        selectedService?.name?.[language] || selectedService?.name?.en
      );

      const botMessage = {
        id: generateId(),
        role: 'bot',
        text: response.text,
        intent: response.intent,
      };

      // Add suggested actions based on intent
      if (response.intent === 'STATUS') {
        botMessage.showStatus = true;
        botMessage.demoStatus = {
          id: 'APP-2026-001234',
          service: selectedService?.name?.[language] || 'Electricity',
          status: language === 'hi' ? 'Progress Mein' : language === 'te' ? 'Progress Lo' : 'In Progress',
          steps: [
            { label: language === 'hi' ? 'Application Submit' : language === 'te' ? 'Application Submit' : 'Application Submitted', done: true },
            { label: language === 'hi' ? 'Documents Verified' : language === 'te' ? 'Documents Verified' : 'Documents Verified', done: true },
            { label: language === 'hi' ? 'Site Inspection' : language === 'te' ? 'Site Inspection' : 'Site Inspection', done: false },
            { label: language === 'hi' ? 'Connection Approved' : language === 'te' ? 'Connection Approved' : 'Connection Approved', done: false },
          ]
        };
      }

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'bot',
        text: language === 'hi'
          ? '⚠️ Kuch error ho gaya. Please dobara try karein.'
          : language === 'te'
            ? '⚠️ Error ayyindi. Please malli try cheyandi.'
            : '⚠️ An error occurred. Please try again.',
        isError: true
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    const serviceName = service.name[language] || service.name.en;
    const msg = language === 'hi'
      ? `Mujhe ${serviceName} service mein help chahiye`
      : language === 'te'
        ? `Naaku ${serviceName} service lo help kavali`
        : `I need help with ${serviceName} service`;
    handleSend(msg);
  };

  const handleQuickAction = (action) => {
    handleSend(action);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Browser does not support voice input');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = language === 'hi' ? 'hi-IN' : language === 'te' ? 'te-IN' : 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => (prev + ' ' + transcript).trim());
    };

    recognition.start();
  };

  const handleLanguageChange = (langCode) => {
    setLanguage(langCode);
    setShowLangDropdown(false);
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="logo-area">
          <div className="logo-icon">
            <Sparkles size={24} color="#fff" />
          </div>
          <div>
            <span className="logo-text">SUVIDHA</span>
            <p style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '2px' }}>
              {labels.tagline}
            </p>
          </div>
          <button
            className="icon-btn"
            style={{ marginLeft: 'auto' }}
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="nav-section">
          {/* Services */}
          <p style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase', opacity: 0.6 }}>
            {labels.selectService}
          </p>
          <div className="service-grid">
            {services.map(service => (
              <button
                key={service.id}
                className="service-btn"
                onClick={() => handleServiceSelect(service)}
                style={{
                  background: selectedService?.id === service.id ? service.color : 'var(--white)',
                  borderColor: selectedService?.id === service.id ? '#000' : 'var(--gray-mid)'
                }}
              >
                <span className="icon">{service.icon}</span>
                <span>{service.name[language] || service.name.en}</span>
              </button>
            ))}
          </div>

          {/* Quick Actions */}
          <p style={{ fontSize: '0.75rem', fontWeight: 700, marginTop: '24px', marginBottom: '10px', textTransform: 'uppercase', opacity: 0.6 }}>
            {labels.quickActions}
          </p>
          {getQuickActions(language).map((action, idx) => {
            const IconComponent = quickActionIcons[action] || FileText;
            return (
              <button
                key={idx}
                className="nav-item"
                onClick={() => handleQuickAction(action)}
              >
                <IconComponent size={20} />
                <span>{action}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: 'var(--border-thin)' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '10px 14px',
            background: 'linear-gradient(135deg, #3b82f6 0%, #14b8a6 100%)',
            color: '#fff',
            borderRadius: '10px',
            fontSize: '0.75rem',
            fontWeight: 700,
            border: 'var(--border-thin)',
            boxShadow: '2px 2px 0px #000'
          }}>
            <Zap size={14} />
            {labels.poweredBy}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="chat-header">
          <div className="header-info" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {!sidebarOpen && (
              <button className="icon-btn" onClick={() => setSidebarOpen(true)}>
                <Menu size={20} />
              </button>
            )}
            <div>
              <h2>{labels.assistant}</h2>
              <p>{labels.tagline} • {selectedService ? (selectedService.name[language] || selectedService.name.en) : languages.find(l => l.code === language)?.native}</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Online Status */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 10px',
              background: isOnline ? '#dcfce7' : '#fee2e2',
              border: '2px solid #000',
              borderRadius: '20px',
              fontSize: '0.7rem',
              fontWeight: 700
            }}>
              {isOnline ? <Wifi size={12} /> : <WifiOff size={12} />}
              {isOnline ? 'LIVE' : 'OFFLINE'}
            </div>

            {/* Language Dropdown */}
            <div className="relative" ref={langDropdownRef} style={{ position: 'relative' }}>
              <button
                className="icon-btn"
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 12px' }}
              >
                <Globe size={18} />
                <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                  {languages.find(l => l.code === language)?.native}
                </span>
                <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {showLangDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '100%',
                      marginTop: '8px',
                      background: 'var(--white)',
                      border: 'var(--border-thin)',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      zIndex: 100,
                      minWidth: '140px',
                      boxShadow: 'var(--shadow-brutal)'
                    }}
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          textAlign: 'left',
                          background: language === lang.code ? '#e0f2fe' : 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          fontWeight: 600,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <span>{lang.native}</span>
                        {language === lang.code && <CheckCircle size={16} color="#3b82f6" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* New Chat */}
            <button className="icon-btn" onClick={handleReset} title={labels.newChat}>
              <RotateCcw size={18} />
            </button>

            {/* Theme */}
            <button className="icon-btn" onClick={() => setIsDarkMode(!isDarkMode)}>
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="chat-messages">
          <AnimatePresence mode="popLayout">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`message-wrapper ${msg.role}`}
              >
                <div className={`avatar ${msg.role}`}>
                  {msg.role === 'bot' ? <Bot size={22} /> : <User size={22} />}
                </div>
                <div className="message-content">
                  <div className="bubble" style={msg.isError ? { background: '#fee2e2', borderColor: '#ef4444' } : {}}>
                    {msg.text}
                    {msg.showStatus && msg.demoStatus && (
                      <StatusTimeline status={msg.demoStatus} />
                    )}
                  </div>
                  {msg.actions && (
                    <ActionButtons actions={msg.actions} onAction={handleQuickAction} />
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="message-wrapper bot">
              <div className="avatar bot"><Bot size={22} /></div>
              <div className="message-content">
                <div className="bubble" style={{ display: 'flex', gap: '8px' }}>
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                      style={{ width: 8, height: 8, borderRadius: '50%', background: '#000' }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <footer className="input-container">
          <form className="input-box" onSubmit={handleSubmit}>
            <Search size={22} style={{ opacity: 0.5, flexShrink: 0 }} />
            <input
              type="text"
              placeholder={labels.typeQuery}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button
              type="button"
              className="icon-btn"
              onClick={handleVoiceInput}
              title={labels.voiceInput}
              style={{
                background: isListening ? '#ef4444' : 'var(--white)',
                color: isListening ? '#fff' : 'var(--black)'
              }}
            >
              <Mic size={20} />
            </button>
            <button
              type="submit"
              className="send-btn"
              disabled={loading || !input.trim()}
              title={labels.send}
            >
              <ArrowUp size={22} strokeWidth={3} />
            </button>
          </form>
        </footer>
      </main>
    </div>
  );
}

export default App;
