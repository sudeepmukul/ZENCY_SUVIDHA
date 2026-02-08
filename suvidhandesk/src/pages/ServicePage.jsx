import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle, Upload, Loader2 } from 'lucide-react';
import { services, formFields } from '../data/mockData';

function ServicePage() {
    const { serviceType } = useParams();
    const navigate = useNavigate();
    const [selectedAction, setSelectedAction] = useState(null);
    const [formData, setFormData] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [receiptId, setReceiptId] = useState(null);

    const service = services.find(s => s.id === serviceType);

    if (!service) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-red-600">Service Not Found</h2>
                <button onClick={() => navigate('/')} className="btn btn-primary mt-4">
                    Go Home
                </button>
            </div>
        );
    }

    const fields = formFields[selectedAction] || formFields.default;

    const handleInputChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        const newReceiptId = `${service.id.toUpperCase().slice(0, 3)}-2026-${Math.floor(Math.random() * 900000) + 100000}`;
        setReceiptId(newReceiptId);
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    const handleViewReceipt = () => {
        navigate(`/receipt/${receiptId}`);
    };

    return (
        <div className="max-w-3xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-4 mb-8"
            >
                <button
                    onClick={() => selectedAction ? setSelectedAction(null) : navigate('/')}
                    className="p-3 bg-white border-2 border-black rounded-lg hover:shadow-[3px_3px_0_#1a1a2e] transition-all"
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">{service.icon}</span>
                        <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                            {service.name}
                        </h1>
                    </div>
                    {selectedAction && (
                        <p className="text-sm text-gray-600 mt-1">
                            {service.actions.find(a => a.id === selectedAction)?.label}
                        </p>
                    )}
                </div>
            </motion.div>

            <AnimatePresence mode="wait">
                {/* Success State */}
                {isSubmitted ? (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center py-12"
                    >
                        <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center border-4 border-green-500">
                            <CheckCircle size={48} className="text-green-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted!</h2>
                        <p className="text-gray-600 mb-2">Your application has been successfully submitted.</p>
                        <div className="inline-block px-4 py-2 bg-gray-100 border-2 border-black rounded-lg font-mono font-bold text-lg mb-6">
                            {receiptId}
                        </div>
                        <div className="flex justify-center gap-4">
                            <button onClick={handleViewReceipt} className="btn btn-primary btn-kiosk">
                                View Receipt
                            </button>
                            <button onClick={() => navigate('/')} className="btn btn-secondary btn-kiosk">
                                Back to Home
                            </button>
                        </div>
                    </motion.div>
                ) : !selectedAction ? (
                    /* Action Selection */
                    <motion.div
                        key="actions"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <h2 className="text-xl font-bold mb-4">What would you like to do?</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {service.actions.map((action, idx) => (
                                <motion.button
                                    key={action.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    onClick={() => setSelectedAction(action.id)}
                                    className="p-6 bg-white border-2 border-black rounded-xl text-left font-semibold hover:shadow-[4px_4px_0_#1a1a2e] transition-all"
                                >
                                    <span className="text-lg">{action.label}</span>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    /* Form */
                    <motion.form
                        key="form"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >
                        {fields.map((field) => (
                            <div key={field.name}>
                                <label className="block text-sm font-bold mb-2 uppercase tracking-wide">
                                    {field.label} {field.required && <span className="text-red-500">*</span>}
                                </label>
                                {field.type === 'textarea' ? (
                                    <textarea
                                        required={field.required}
                                        className="input-field min-h-[120px] resize-none"
                                        placeholder={`Enter ${field.label.toLowerCase()}`}
                                        value={formData[field.name] || ''}
                                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                                    />
                                ) : field.type === 'select' ? (
                                    <select
                                        required={field.required}
                                        className="input-field"
                                        value={formData[field.name] || ''}
                                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                                    >
                                        <option value="">Select {field.label}</option>
                                        {field.options?.map(opt => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                ) : field.type === 'file' ? (
                                    <div className="relative">
                                        <input
                                            type="file"
                                            className="hidden"
                                            id={field.name}
                                            onChange={(e) => handleInputChange(field.name, e.target.files?.[0]?.name || '')}
                                        />
                                        <label
                                            htmlFor={field.name}
                                            className="flex items-center justify-center gap-3 p-6 bg-gray-50 border-2 border-dashed border-gray-400 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all"
                                        >
                                            <Upload size={24} className="text-gray-500" />
                                            <span className="text-gray-600 font-medium">
                                                {formData[field.name] || 'Click to upload document'}
                                            </span>
                                        </label>
                                    </div>
                                ) : (
                                    <input
                                        type={field.type}
                                        required={field.required}
                                        className="input-field"
                                        placeholder={`Enter ${field.label.toLowerCase()}`}
                                        value={formData[field.name] || ''}
                                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                                    />
                                )}
                            </div>
                        ))}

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
                                    'Submit Request'
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => setSelectedAction(null)}
                                className="btn btn-secondary btn-kiosk"
                            >
                                Back
                            </button>
                        </div>
                    </motion.form>
                )}
            </AnimatePresence>
        </div>
    );
}

export default ServicePage;
