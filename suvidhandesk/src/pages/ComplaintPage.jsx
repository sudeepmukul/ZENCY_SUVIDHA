import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle, MessageSquare } from 'lucide-react';
import { services } from '../data/mockData';

function ComplaintPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        service: '',
        mobile: '',
        address: '',
        description: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [complaintId, setComplaintId] = useState(null);

    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        await new Promise(resolve => setTimeout(resolve, 2000));

        const id = `CMP-2026-${Math.floor(Math.random() * 900000) + 100000}`;
        setComplaintId(id);
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-2xl mx-auto text-center py-12"
            >
                <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center border-4 border-green-500">
                    <CheckCircle size={48} className="text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-green-700 mb-2">Complaint Registered!</h2>
                <p className="text-gray-600 mb-4">Your complaint has been submitted successfully.</p>
                <div className="inline-block px-4 py-2 bg-gray-100 border-2 border-black rounded-lg font-mono font-bold text-lg mb-6">
                    {complaintId}
                </div>
                <p className="text-sm text-gray-500 mb-6">
                    You can track your complaint status using this ID.
                </p>
                <div className="flex justify-center gap-4">
                    <button onClick={() => navigate('/status')} className="btn btn-primary btn-kiosk">
                        Track Status
                    </button>
                    <button onClick={() => navigate('/')} className="btn btn-secondary btn-kiosk">
                        Back to Home
                    </button>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="flex items-center gap-3 mb-2">
                    <MessageSquare size={32} className="text-red-500" />
                    <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                        File a Complaint
                    </h1>
                </div>
                <p className="text-gray-600">
                    Report service issues or grievances. We aim to resolve within 72 hours.
                </p>
            </motion.div>

            <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                onSubmit={handleSubmit}
                className="space-y-6 brutal-card p-8"
            >
                <div>
                    <label className="block text-sm font-bold mb-2 uppercase tracking-wide">
                        Service Type <span className="text-red-500">*</span>
                    </label>
                    <select
                        required
                        className="input-field"
                        value={formData.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                    >
                        <option value="">Select a service</option>
                        {services.map(s => (
                            <option key={s.id} value={s.id}>{s.icon} {s.name}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-bold mb-2 uppercase tracking-wide">
                        Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        className="input-field"
                        placeholder="Enter 10-digit mobile number"
                        value={formData.mobile}
                        onChange={(e) => handleChange('mobile', e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-bold mb-2 uppercase tracking-wide">
                        Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        required
                        className="input-field min-h-[100px] resize-none"
                        placeholder="Enter complete address"
                        value={formData.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-bold mb-2 uppercase tracking-wide">
                        Complaint Details <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        required
                        className="input-field min-h-[150px] resize-none"
                        placeholder="Describe your issue in detail..."
                        value={formData.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                    />
                </div>

                <div className="flex gap-4 pt-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn btn-primary btn-kiosk flex-1 disabled:opacity-50"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 size={24} className="animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            <>
                                <Send size={20} />
                                Submit Complaint
                            </>
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="btn btn-secondary btn-kiosk"
                    >
                        Cancel
                    </button>
                </div>
            </motion.form>
        </div>
    );
}

export default ComplaintPage;
