import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Clock, FileCheck } from 'lucide-react';
import { services } from '../data/mockData';

function HomePage() {
    const navigate = useNavigate();

    const features = [
        { icon: Shield, label: 'Secure', desc: 'Aadhaar verified' },
        { icon: Clock, label: '24/7 Access', desc: 'Anytime service' },
        { icon: FileCheck, label: 'Paperless', desc: 'Digital receipts' },
    ];

    return (
        <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    Welcome to <span className="text-blue-600">SUVIDHA</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Your one-stop digital helpdesk for all civic utility services.
                    Fast, transparent, and citizen-friendly.
                </p>
            </motion.div>

            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {features.map((feat, i) => (
                    <motion.div
                        key={feat.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3 px-5 py-3 bg-white border-2 border-black rounded-full font-semibold"
                        style={{ boxShadow: '3px 3px 0 #1a1a2e' }}
                    >
                        <feat.icon size={20} className="text-blue-600" />
                        <div className="text-left">
                            <div className="text-sm font-bold">{feat.label}</div>
                            <div className="text-xs text-gray-500">{feat.desc}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Services Grid */}
            <h2 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: 'var(--font-display)' }}>
                Select a Service
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {services.map((service, index) => (
                    <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate(`/service/${service.id}`)}
                        className="service-card cursor-pointer"
                    >
                        <div
                            className={`icon-wrapper bg-gradient-to-br ${service.color}`}
                            style={{ boxShadow: '3px 3px 0 #1a1a2e' }}
                        >
                            <span className="text-4xl">{service.icon}</span>
                        </div>
                        <h3 className="text-xl font-bold">{service.name}</h3>
                        <p className="text-sm text-gray-600 text-center">{service.description}</p>
                        <div className="flex items-center gap-1 text-blue-600 font-semibold text-sm mt-2">
                            Get Started <ArrowRight size={16} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Quick Access */}
            <div className="mt-12 p-6 glass-card">
                <h3 className="font-bold text-lg mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    Quick Actions
                </h3>
                <div className="flex flex-wrap gap-3">
                    <button
                        onClick={() => navigate('/status')}
                        className="btn btn-secondary"
                    >
                        🔍 Track Application
                    </button>
                    <button
                        onClick={() => navigate('/complaint')}
                        className="btn btn-secondary"
                    >
                        📝 File Complaint
                    </button>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
