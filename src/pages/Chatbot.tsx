import { useState, useRef, useEffect } from 'react';
import { Send, Loader } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your Med AI Assistant. I'm here to provide information about medications, side effects, dosages, and drug interactions. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Medication database for chatbot
  const medicationDatabase: Record<string, any> = {
    'aspirin': {
      uses: 'Used to relieve mild to moderate pain, reduce fever, and prevent blood clots.',
      dosage: 'Usual adult dose: 325-650 mg every 4-6 hours, not exceeding 4000 mg per day.',
      sideEffects: ['Stomach upset', 'Heartburn', 'Nausea', 'Allergic reactions'],
      precautions: 'Not recommended for people with bleeding disorders or ulcers. Avoid during pregnancy.',
      interactions: 'May interact with anticoagulants, NSAIDs, and some blood pressure medications.',
    },
    'ibuprofen': {
      uses: 'Relieves pain, reduces fever, and decreases inflammation. Used for headaches, muscle aches, arthritis, and menstrual cramps.',
      dosage: 'Usual adult dose: 200-400 mg every 4-6 hours, not exceeding 1200 mg per day without prescription.',
      sideEffects: ['Stomach upset', 'Heartburn', 'Nausea', 'Dizziness', 'Rash'],
      precautions: 'Avoid with history of ulcers or kidney disease. Not recommended during last trimester of pregnancy.',
      interactions: 'May interact with blood thinners, certain blood pressure medications, and corticosteroids.',
    },
    'paracetamol': {
      uses: 'Used to reduce fever and relieve mild to moderate pain. Does not reduce inflammation.',
      dosage: 'Usual adult dose: 325-650 mg every 4-6 hours, not exceeding 3000-4000 mg per day.',
      sideEffects: ['Rare, but can cause allergic reactions', 'Liver damage at high doses'],
      precautions: 'Use with caution in patients with liver disease. Avoid alcohol consumption.',
      interactions: 'May interact with warfarin and other medications. Alcohol increases risk of liver damage.',
    },
    'amoxicillin': {
      uses: 'Antibiotic used to treat bacterial infections including ear infections, throat infections, and urinary tract infections.',
      dosage: 'Usual adult dose: 250-500 mg every 8 hours or 500-875 mg every 12 hours.',
      sideEffects: ['Nausea', 'Diarrhea', 'Rash', 'Vomiting', 'Allergic reactions'],
      precautions: 'Not recommended for patients allergic to penicillin. Inform doctor about allergy history.',
      interactions: 'May reduce effectiveness of oral contraceptives. Can interact with methotrexate.',
    },
    'omeprazole': {
      uses: 'Reduces stomach acid production. Used to treat heartburn, acid reflux, and GERD. Helps heal ulcers.',
      dosage: 'Usual adult dose: 20 mg once daily, may increase to 40 mg for severe cases.',
      sideEffects: ['Headache', 'Nausea', 'Diarrhea', 'Abdominal pain', 'Fatigue'],
      precautions: 'Long-term use may reduce vitamin B12 and calcium absorption. Tell doctor about kidney disease.',
      interactions: 'May interact with clopidogrel, ketoconazole, and certain HIV medications.',
    },
    'metformin': {
      uses: 'Used to control blood sugar levels in type 2 diabetes. Helps improve how the body uses insulin.',
      dosage: 'Usual adult dose: 500 mg once or twice daily with meals, may increase gradually up to 2000 mg daily.',
      sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset', 'Metallic taste', 'Vitamin B12 deficiency'],
      precautions: 'Avoid with severe kidney disease, liver disease, or heart failure. Monitor kidney function regularly.',
      interactions: 'May interact with certain medications and contrast dyes used in imaging procedures.',
    },
  };

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Check for medication name
    for (const [medName, medInfo] of Object.entries(medicationDatabase) as Array<[string, any]>) {
      if (lowerMessage.includes(medName)) {
        // Check what the user is asking about
        if (lowerMessage.includes('use') || lowerMessage.includes('what is')) {
          return `**${medName.toUpperCase()} Uses:** ${medInfo.uses}`;
        } else if (lowerMessage.includes('dose') || lowerMessage.includes('dosage')) {
          return `**${medName.toUpperCase()} Dosage:** ${medInfo.dosage}`;
        } else if (lowerMessage.includes('side effect') || lowerMessage.includes('adverse')) {
          return `**${medName.toUpperCase()} Side Effects:**\n${medInfo.sideEffects.map(e => `• ${e}`).join('\n')}`;
        } else if (lowerMessage.includes('precaution') || lowerMessage.includes('warning')) {
          return `**${medName.toUpperCase()} Precautions:** ${medInfo.precautions}`;
        } else if (lowerMessage.includes('interact')) {
          return `**${medName.toUpperCase()} Interactions:** ${medInfo.interactions}`;
        } else {
          return `Here's information about ${medName}:\n\n**Uses:** ${medInfo.uses}\n\n**Dosage:** ${medInfo.dosage}\n\n**Side Effects:** ${medInfo.sideEffects.join(', ')}\n\nWould you like more specific information about this medication?`;
        }
      }
    }

    // General responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return 'Hello! How can I assist you with medication information today?';
    } else if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
      return 'I can help you with:\n• Information about specific medications\n• Dosage recommendations\n• Side effects and precautions\n• Drug interactions\n• General medication questions\n\nJust ask me about any medication!';
    } else if (lowerMessage.includes('fever') || lowerMessage.includes('pain')) {
      return 'For fever and pain relief, common options include:\n• Aspirin\n• Ibuprofen\n• Paracetamol\n\nEach has different uses and precautions. Would you like specific information about any of these?';
    } else if (lowerMessage.includes('infection') || lowerMessage.includes('bacteria')) {
      return 'For bacterial infections, antibiotics like Amoxicillin are commonly prescribed. However, always consult with a healthcare provider for proper diagnosis and treatment. Would you like information about Amoxicillin?';
    } else if (lowerMessage.includes('heartburn') || lowerMessage.includes('acid') || lowerMessage.includes('gerd')) {
      return 'For heartburn and acid reflux, Omeprazole is a commonly used medication. Would you like detailed information about it?';
    } else if (lowerMessage.includes('diabetes') || lowerMessage.includes('blood sugar')) {
      return 'For type 2 diabetes management, Metformin is one of the most commonly prescribed medications. Would you like to know more about it?';
    } else if (lowerMessage.includes('allergy') || lowerMessage.includes('allergies')) {
      return 'For allergies, antihistamines are commonly used. Are you experiencing specific allergy symptoms? Would you like information about allergy medications?';
    } else if (lowerMessage.includes('side effect')) {
      return 'Most medications have potential side effects. Could you specify which medication you\'d like to know about? I have information on Aspirin, Ibuprofen, Paracetamol, Amoxicillin, Omeprazole, and Metformin.';
    } else if (lowerMessage.includes('pregnant') || lowerMessage.includes('pregnancy')) {
      return '⚠️ If you\'re pregnant, it\'s crucial to consult with your doctor before taking any medication. Some medications are safe during pregnancy, while others are not. Please speak with your healthcare provider.';
    } else if (lowerMessage.includes('emergency') || lowerMessage.includes('poison') || lowerMessage.includes('overdose')) {
      return '🚨 For medical emergencies, please call emergency services immediately or go to the nearest hospital. This chatbot is for information only and cannot replace emergency medical care.';
    } else if (lowerMessage.includes('thank')) {
      return 'You\'re welcome! Is there anything else you\'d like to know about medications?';
    } else {
      return 'I can help with medication information. Could you ask me about a specific medication or medical condition? I have detailed information about Aspirin, Ibuprofen, Paracetamol, Amoxicillin, Omeprazole, and Metformin.';
    }
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = generateResponse(inputValue);
      const botMessage: Message = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
    }, 500);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="pt-20 min-h-screen pb-12 flex flex-col">
      <div className="max-w-4xl mx-auto w-full px-4 md:px-8 flex-1 flex flex-col">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Med AI Chatbot</h1>

        {/* Chat Container */}
        <div className="bg-white rounded-xl shadow-lg flex-1 flex flex-col overflow-hidden">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-2xl rounded-tr-none'
                      : 'bg-gray-100 text-gray-900 rounded-2xl rounded-tl-none'
                  } px-6 py-4 break-words`}
                >
                  <p className="whitespace-pre-wrap text-sm md:text-base">{message.text}</p>
                  <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-900 rounded-2xl rounded-tl-none px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Loader className="animate-spin" size={18} />
                    <span className="text-sm">Typing...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t p-6 bg-gray-50">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
                onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about medications, symptoms, dosage, side effects..."
                className="flex-1 px-6 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              💡 Available medications: Aspirin, Ibuprofen, Paracetamol, Amoxicillin, Omeprazole, Metformin
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <p className="text-sm text-gray-700">
            <strong>⚠️ Important:</strong> This chatbot provides general medication information for educational purposes only. It is not a substitute for professional medical advice. Always consult with a qualified healthcare provider before starting, stopping, or changing any medication. In case of medical emergency, call emergency services immediately.
          </p>
        </div>
      </div>
    </div>
  );
}
