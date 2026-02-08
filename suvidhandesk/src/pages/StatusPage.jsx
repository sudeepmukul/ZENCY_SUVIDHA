import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CheckCircle, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import { mockApplications } from '../data/mockData';

function StatusPage() {
    const navigate = useNavigate();
    const [searchId, setSearchId] = useState('');
    const [searchResult, setSearchResult] = useState(null);
    const [notFound, setNotFound] = useState(false);
    const [isSearching, setIsSearching] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchId.trim()) return;

        setIsSearching(true);
        setNotFound(false);

        await new Promise(resolve => setTimeout(resolve, 1000));

        const found = mockApplications.find(app => app.id.toLowerCase() === searchId.toLowerCase());
        if (found) {
            setSearchResult(found);
        } else {
            setSearchResult(null);
            setNotFound(true);
        }
        setIsSearching(false);
    };

    const getStatusBadge = (status) => {
        const styles = {
            'approved': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
            'in-progress': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock },
            'pending': { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: Clock },
            'rejected': { bg: 'bg-red-100', text: 'text-red-700', icon: AlertCircle },
        };
        const style = styles[status] || styles.pending;
        return (
            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm border-2 border-black ${style.bg} ${style.text}`}>
                <style.icon size={16} />
                {status.replace('-', ' ').toUpperCase()}
            </span>
        );
    };

    return (
        <div className="max-w-3xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="flex items-center gap-3 mb-2">
                    <Search size={32} className="text-blue-600" />
                    <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                        Track Application Status
                    </h1>
                </div>
                <p className="text-gray-600">
                    Enter your Application ID or Complaint ID to check the current status.
                </p>
            </motion.div>

            {/* Search Form */}
            <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSearch}
                className="brutal-card p-6 mb-8"
            >
                <div className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Enter Application ID (e.g., APP-2026-001234)"
                        className="input-field flex-1"
                        value={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                    />
                    <button
                        type="submit"
                        disabled={isSearching || !searchId.trim()}
                        className="btn btn-primary disabled:opacity-50"
                    >
                        {isSearching ? 'Searching...' : 'Search'}
                    </button>
                </div>

                {/* Demo IDs */}
                <div className="mt-4 text-sm text-gray-500">
                    <span className="font-semibold">Try demo IDs: </span>
                    {mockApplications.map(app => (
                        <button
                            key={app.id}
                            type="button"
                            onClick={() => setSearchId(app.id)}
                            className="text-blue-600 hover:underline ml-2"
                        >
                            {app.id}
                        </button>
                    ))}
                </div>
            </motion.form>

            {/* Results */}
            <AnimatePresence mode="wait">
                {notFound && (
                    <motion.div
                        key="notfound"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-center py-12 brutal-card"
                    >
                        <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
                        <h3 className="text-xl font-bold text-red-600 mb-2">No Records Found</h3>
                        <p className="text-gray-600">
                            Please check the ID and try again, or contact support.
                        </p>
                    </motion.div>
                )}

                {searchResult && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="brutal-card p-6"
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-6 pb-4 border-b-2 border-gray-200">
                            <div>
                                <p className="text-sm text-gray-500 font-semibold">APPLICATION ID</p>
                                <p className="text-xl font-mono font-bold">{searchResult.id}</p>
                                <p className="text-sm text-gray-600 mt-1">
                                    {searchResult.service} • {searchResult.type}
                                </p>
                            </div>
                            {getStatusBadge(searchResult.status)}
                        </div>

                        {/* Timeline */}
                        <h4 className="font-bold text-lg mb-4">Progress Timeline</h4>
                        <div className="space-y-4">
                            {searchResult.steps.map((step, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="flex flex-col items-center">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step.completed
                                                ? 'bg-green-500 border-green-600 text-white'
                                                : 'bg-gray-100 border-gray-300 text-gray-400'
                                            }`}>
                                            {step.completed ? <CheckCircle size={16} /> : idx + 1}
                                        </div>
                                        {idx < searchResult.steps.length - 1 && (
                                            <div className={`w-0.5 h-12 ${step.completed ? 'bg-green-500' : 'bg-gray-300'}`} />
                                        )}
                                    </div>
                                    <div className="pt-1">
                                        <p className={`font-semibold ${step.completed ? 'text-black' : 'text-gray-400'}`}>
                                            {step.label}
                                        </p>
                                        {step.date && (
                                            <p className="text-sm text-gray-500">{step.date}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 pt-4 border-t-2 border-gray-200">
                            <button
                                onClick={() => navigate(`/receipt/${searchResult.id}`)}
                                className="btn btn-secondary w-full"
                            >
                                View Receipt <ArrowRight size={16} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default StatusPage;
