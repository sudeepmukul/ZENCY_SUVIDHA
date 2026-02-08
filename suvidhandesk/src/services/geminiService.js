// Gemini API Service for SUVIDHA
const GEMINI_API_KEY = 'AIzaSyAEOH2P2jhF_eDc0I1dwmOHaZH0y5khAYk';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

// System prompt for SUVIDHA assistant
const getSystemPrompt = (language) => {
    const langInstructions = {
        en: 'Respond in English.',
        hi: 'Respond in Hinglish (Hindi + English mix using Roman/Latin script). Example: "Aapka new connection ke liye application submit ho gaya hai. Aap status track kar sakte hain."',
        te: 'Respond in Tenglish (Telugu + English mix using Roman/Latin script). Example: "Mee new connection kosam application submit ayyindi. Mee status track cheyochu."',
    };

    return `You are SUVIDHA (Smart Urban Virtual Interactive Digital Helpdesk Assistant), a friendly AI assistant for Indian citizens at a public kiosk. You help with civic utility services including:

1. **Electricity** - New connections, bill payments, outage reports, meter reading
2. **Water Supply** - New connections, bill payments, quality complaints, leakage reports  
3. **Gas Distribution** - PNG connections, cylinder refills, safety checks
4. **Waste Management** - Pickup scheduling, missed collection, bulk waste

Guidelines:
- Be polite, helpful, and concise
- Use simple language that common citizens can understand
- For service requests, ask for required details step by step
- Provide clear next steps and reference numbers when applicable
- If user selects a service, focus responses on that service
- Use emojis sparingly to make responses friendly
- ${langInstructions[language] || langInstructions.en}

Current context: You are deployed at a Smart City kiosk in India, helping citizens access government utility services digitally.`;
};

// Format chat history for Gemini
const formatHistory = (messages, language) => {
    const contents = [];

    // Add system instruction as first user message
    contents.push({
        role: 'user',
        parts: [{ text: getSystemPrompt(language) }]
    });
    contents.push({
        role: 'model',
        parts: [{ text: 'Understood. I am SUVIDHA, ready to help citizens with utility services.' }]
    });

    // Add conversation history
    messages.forEach(msg => {
        contents.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
        });
    });

    return contents;
};

// Call Gemini API
export const sendToGemini = async (userMessage, history, language = 'en', selectedService = null) => {
    try {
        // Build context with service info
        let contextMessage = userMessage;
        if (selectedService) {
            contextMessage = `[User has selected ${selectedService} service] ${userMessage}`;
        }

        // Prepare messages
        const messages = [...history, { role: 'user', text: contextMessage }];
        const contents = formatHistory(messages, language);

        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: contents,
                generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 1024,
                },
                safetySettings: [
                    { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                    { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                    { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                    { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                ],
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Gemini API Error:', errorData);
            throw new Error(errorData.error?.message || 'API request failed');
        }

        const data = await response.json();

        // Extract text from response
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!responseText) {
            throw new Error('No response from AI');
        }

        return {
            success: true,
            text: responseText,
            intent: detectIntent(userMessage, responseText),
        };
    } catch (error) {
        console.error('Gemini API Error:', error);
        return {
            success: false,
            text: getOfflineResponse(userMessage, language),
            intent: 'ERROR',
            error: error.message,
        };
    }
};

// Detect intent from message
const detectIntent = (userMessage, response) => {
    const msg = userMessage.toLowerCase();

    if (msg.includes('connection') || msg.includes('apply') || msg.includes('new')) {
        return 'SERVICE';
    }
    if (msg.includes('bill') || msg.includes('pay') || msg.includes('payment')) {
        return 'PAYMENT';
    }
    if (msg.includes('complaint') || msg.includes('issue') || msg.includes('problem')) {
        return 'COMPLAINT';
    }
    if (msg.includes('status') || msg.includes('track') || msg.includes('check')) {
        return 'STATUS';
    }
    return 'GENERAL';
};

// Offline fallback responses
const getOfflineResponse = (message, language) => {
    const responses = {
        en: "I'm currently experiencing connection issues. Please try again in a moment, or speak to our helpdesk staff for immediate assistance. 🙏",
        hi: "Mujhe abhi connection mein problem aa rahi hai. Please thodi der baad try karein, ya helpdesk staff se baat karein. 🙏",
        te: "Naaku ippudu connection problem vasthundi. Please konchem sepu tarvata try cheyandi, leda helpdesk staff tho maatladandi. 🙏",
    };
    return responses[language] || responses.en;
};

// Get welcome message based on language
export const getWelcomeMessage = (language) => {
    const messages = {
        en: `Namaste! 🙏 Welcome to **SUVIDHA** - Smart Urban Virtual Interactive Digital Helpdesk Assistant.

I'm here to help you with:
• ⚡ Electricity services
• 💧 Water supply
• 🔥 Gas connections  
• ♻️ Waste management

Select a service from the sidebar or type your query below!`,
        hi: `Namaste! 🙏 **SUVIDHA** mein aapka swagat hai - Smart Urban Digital Helpdesk Assistant.

Main aapki help kar sakta/sakti hoon:
• ⚡ Bijli services
• 💧 Paani supply
• 🔥 Gas connections
• ♻️ Kachra management

Sidebar se service select karein ya neeche apna sawaal type karein!`,
        te: `Namaste! 🙏 **SUVIDHA** ki welcome - Smart Urban Digital Helpdesk Assistant.

Nenu mee ki help cheyagalanu:
• ⚡ Electricity services
• 💧 Water supply
• 🔥 Gas connections
• ♻️ Waste management

Sidebar nunchi service select cheyandi leda kindha mee question type cheyandi!`,
    };
    return messages[language] || messages.en;
};

// Get quick actions based on language
export const getQuickActions = (language) => {
    const actions = {
        en: ['New Connection', 'Pay Bill', 'File Complaint', 'Track Status'],
        hi: ['Naya Connection', 'Bill Payment', 'Complaint Karein', 'Status Check'],
        te: ['Kotha Connection', 'Bill Payment', 'Complaint Cheyandi', 'Status Check'],
    };
    return actions[language] || actions.en;
};

export default { sendToGemini, getWelcomeMessage, getQuickActions };
