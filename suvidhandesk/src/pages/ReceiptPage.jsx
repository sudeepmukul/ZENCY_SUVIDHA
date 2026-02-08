import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Printer, Download, ArrowLeft, CheckCircle, QrCode } from 'lucide-react';

function ReceiptPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const currentDate = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });

    const currentTime = new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
    });

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="max-w-2xl mx-auto">
            {/* Action Buttons (Hidden on Print) */}
            <div className="flex justify-between items-center mb-6 print:hidden">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-black rounded-lg hover:shadow-[3px_3px_0_#1a1a2e] transition-all font-semibold"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </button>
                <div className="flex gap-3">
                    <button
                        onClick={handlePrint}
                        className="btn btn-primary"
                    >
                        <Printer size={18} />
                        Print
                    </button>
                    <button className="btn btn-secondary">
                        <Download size={18} />
                        Download PDF
                    </button>
                </div>
            </div>

            {/* Receipt Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border-[3px] border-black rounded-2xl overflow-hidden"
                style={{ boxShadow: '6px 6px 0 #1a1a2e' }}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                                SUVIDHA
                            </h1>
                            <p className="text-blue-100 text-sm">Smart Urban Digital Helpdesk</p>
                        </div>
                        <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                            <CheckCircle size={40} className="text-green-500" />
                        </div>
                    </div>
                </div>

                {/* Status Banner */}
                <div className="bg-green-100 border-b-2 border-green-500 px-6 py-3 flex items-center justify-center gap-2">
                    <CheckCircle size={20} className="text-green-600" />
                    <span className="font-bold text-green-700">Application Submitted Successfully</span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Reference Number */}
                    <div className="text-center p-4 bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl">
                        <p className="text-sm text-gray-500 font-semibold mb-1">APPLICATION REFERENCE NUMBER</p>
                        <p className="text-2xl font-mono font-bold tracking-wider">{id}</p>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 font-semibold uppercase">Date</p>
                            <p className="font-bold">{currentDate}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 font-semibold uppercase">Time</p>
                            <p className="font-bold">{currentTime}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg col-span-2">
                            <p className="text-xs text-gray-500 font-semibold uppercase">Service Type</p>
                            <p className="font-bold">
                                {id?.startsWith('ELE') ? '⚡ Electricity' :
                                    id?.startsWith('WAT') ? '💧 Water Supply' :
                                        id?.startsWith('GAS') ? '🔥 Gas Distribution' :
                                            id?.startsWith('WAS') ? '♻️ Waste Management' :
                                                id?.startsWith('CMP') ? '📝 Complaint' : 'General Request'}
                            </p>
                        </div>
                    </div>

                    {/* QR Code Placeholder */}
                    <div className="flex justify-center">
                        <div className="w-32 h-32 bg-gray-100 border-2 border-black rounded-xl flex flex-col items-center justify-center">
                            <QrCode size={48} className="text-gray-400" />
                            <p className="text-xs text-gray-400 mt-1">Scan for Details</p>
                        </div>
                    </div>

                    {/* Important Notes */}
                    <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4">
                        <h4 className="font-bold text-amber-700 mb-2">Important Information</h4>
                        <ul className="text-sm text-amber-800 space-y-1">
                            <li>• Save this receipt for future reference</li>
                            <li>• Track your application status using the reference number</li>
                            <li>• Expected processing time: 3-5 working days</li>
                            <li>• For queries, contact: 1800-XXX-XXXX (Toll Free)</li>
                        </ul>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-100 border-t-2 border-gray-200 px-6 py-4 text-center">
                    <p className="text-sm text-gray-600">
                        Powered by <strong>C-DAC</strong> | Ministry of Electronics & IT
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                        This is a computer-generated receipt. No signature required.
                    </p>
                </div>
            </motion.div>
        </div>
    );
}

export default ReceiptPage;
