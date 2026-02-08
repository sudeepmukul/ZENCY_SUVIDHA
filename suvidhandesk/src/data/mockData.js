// Mock data for services
export const services = [
    {
        id: 'electricity',
        name: 'Electricity',
        icon: '⚡',
        color: 'from-yellow-400 to-orange-500',
        description: 'Bill payment, new connection, outage reporting',
        actions: [
            { id: 'new-connection', label: 'New Connection' },
            { id: 'bill-payment', label: 'Pay Bill' },
            { id: 'meter-reading', label: 'Submit Meter Reading' },
            { id: 'outage-report', label: 'Report Outage' },
        ],
    },
    {
        id: 'water',
        name: 'Water Supply',
        icon: '💧',
        color: 'from-blue-400 to-cyan-500',
        description: 'Water connection, billing, quality complaints',
        actions: [
            { id: 'new-connection', label: 'New Connection' },
            { id: 'bill-payment', label: 'Pay Bill' },
            { id: 'quality-complaint', label: 'Water Quality Issue' },
            { id: 'leakage-report', label: 'Report Leakage' },
        ],
    },
    {
        id: 'gas',
        name: 'Gas Distribution',
        icon: '🔥',
        color: 'from-red-400 to-pink-500',
        description: 'PNG connection, refill booking, safety check',
        actions: [
            { id: 'new-connection', label: 'Apply for PNG' },
            { id: 'refill-booking', label: 'Book Cylinder Refill' },
            { id: 'safety-check', label: 'Request Safety Check' },
            { id: 'transfer', label: 'Transfer Connection' },
        ],
    },
    {
        id: 'waste',
        name: 'Waste Management',
        icon: '♻️',
        color: 'from-green-400 to-emerald-500',
        description: 'Garbage pickup, recycling, bulk waste',
        actions: [
            { id: 'schedule-pickup', label: 'Schedule Pickup' },
            { id: 'missed-collection', label: 'Missed Collection' },
            { id: 'bulk-waste', label: 'Bulk Waste Request' },
            { id: 'recycling', label: 'Recycling Inquiry' },
        ],
    },
];

// Mock form fields for each action
export const formFields = {
    'new-connection': [
        { name: 'fullName', label: 'Full Name', type: 'text', required: true },
        { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true },
        { name: 'address', label: 'Address', type: 'textarea', required: true },
        { name: 'pincode', label: 'Pincode', type: 'text', required: true },
        { name: 'idProof', label: 'ID Proof Type', type: 'select', options: ['Aadhaar', 'PAN', 'Voter ID', 'Passport'], required: true },
        { name: 'idNumber', label: 'ID Number', type: 'text', required: true },
        { name: 'document', label: 'Upload Document', type: 'file', required: true },
    ],
    'bill-payment': [
        { name: 'consumerId', label: 'Consumer ID / Account Number', type: 'text', required: true },
        { name: 'mobile', label: 'Registered Mobile', type: 'tel', required: true },
        { name: 'amount', label: 'Amount to Pay (₹)', type: 'number', required: true },
    ],
    'outage-report': [
        { name: 'consumerId', label: 'Consumer ID', type: 'text', required: false },
        { name: 'mobile', label: 'Contact Number', type: 'tel', required: true },
        { name: 'address', label: 'Affected Area Address', type: 'textarea', required: true },
        { name: 'description', label: 'Describe the Issue', type: 'textarea', required: true },
    ],
    // Default fallback
    default: [
        { name: 'fullName', label: 'Full Name', type: 'text', required: true },
        { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true },
        { name: 'description', label: 'Request Details', type: 'textarea', required: true },
    ],
};

// Mock status data
export const mockApplications = [
    {
        id: 'APP-2026-001234',
        service: 'Electricity',
        type: 'New Connection',
        status: 'approved',
        date: '2026-02-01',
        steps: [
            { label: 'Application Submitted', completed: true, date: '2026-02-01' },
            { label: 'Documents Verified', completed: true, date: '2026-02-02' },
            { label: 'Site Inspection', completed: true, date: '2026-02-04' },
            { label: 'Connection Approved', completed: true, date: '2026-02-05' },
            { label: 'Installation Pending', completed: false, date: null },
        ],
    },
    {
        id: 'CMP-2026-005678',
        service: 'Water Supply',
        type: 'Complaint',
        status: 'in-progress',
        date: '2026-02-05',
        steps: [
            { label: 'Complaint Registered', completed: true, date: '2026-02-05' },
            { label: 'Assigned to Field Team', completed: true, date: '2026-02-05' },
            { label: 'Under Investigation', completed: false, date: null },
            { label: 'Resolution', completed: false, date: null },
        ],
    },
];
