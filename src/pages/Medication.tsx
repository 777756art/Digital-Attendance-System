import { useState } from 'react';
import { Search, X } from 'lucide-react';

interface Medication {
  id: number;
  name: string;
  genericName: string;
  symptoms: string[];
  uses: string;
  dosage: string;
  sideEffects: string[];
  precautions: string;
  interactions: string;
  classification: string;
}

const medicationsDatabase: Medication[] = [
  {
    id: 1,
    name: 'Aspirin',
    genericName: 'Acetylsalicylic Acid',
    symptoms: ['headache', 'fever', 'pain', 'muscle pain'],
    uses: 'Used to relieve mild to moderate pain, reduce fever, and prevent blood clots.',
    dosage: 'Usual adult dose: 325-650 mg every 4-6 hours, not exceeding 4000 mg per day.',
    sideEffects: ['Stomach upset', 'Heartburn', 'Nausea', 'Allergic reactions'],
    precautions: 'Not recommended for people with bleeding disorders or ulcers. Avoid during pregnancy.',
    interactions: 'May interact with anticoagulants, NSAIDs, and some blood pressure medications.',
    classification: 'Analgesic & Antipyretic'
  },
  {
    id: 2,
    name: 'Ibuprofen',
    genericName: 'Ibuprofen',
    symptoms: ['headache', 'fever', 'pain', 'muscle pain', 'arthritis'],
    uses: 'Relieves pain, reduces fever, and decreases inflammation. Used for headaches, muscle aches, arthritis, and menstrual cramps.',
    dosage: 'Usual adult dose: 200-400 mg every 4-6 hours, not exceeding 1200 mg per day without prescription.',
    sideEffects: ['Stomach upset', 'Heartburn', 'Nausea', 'Dizziness', 'Rash'],
    precautions: 'Avoid with history of ulcers or kidney disease. Not recommended during last trimester of pregnancy.',
    interactions: 'May interact with blood thinners, certain blood pressure medications, and corticosteroids.',
    classification: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)'
  },
  {
    id: 3,
    name: 'Paracetamol',
    genericName: 'Acetaminophen',
    symptoms: ['headache', 'fever', 'pain', 'cold'],
    uses: 'Used to reduce fever and relieve mild to moderate pain. Does not reduce inflammation.',
    dosage: 'Usual adult dose: 325-650 mg every 4-6 hours, not exceeding 3000-4000 mg per day.',
    sideEffects: ['Rare, but can cause allergic reactions', 'Liver damage at high doses'],
    precautions: 'Use with caution in patients with liver disease. Avoid alcohol consumption.',
    interactions: 'May interact with warfarin and other medications. Alcohol increases risk of liver damage.',
    classification: 'Analgesic & Antipyretic'
  },
  {
    id: 4,
    name: 'Omeprazole',
    genericName: 'Omeprazole',
    symptoms: ['acid reflux', 'heartburn', 'GERD', 'stomach pain'],
    uses: 'Reduces stomach acid production. Used to treat heartburn, acid reflux, and GERD. Helps heal ulcers.',
    dosage: 'Usual adult dose: 20 mg once daily, may increase to 40 mg for severe cases.',
    sideEffects: ['Headache', 'Nausea', 'Diarrhea', 'Abdominal pain', 'Fatigue'],
    precautions: 'Long-term use may reduce vitamin B12 and calcium absorption. Tell doctor about kidney disease.',
    interactions: 'May interact with clopidogrel, ketoconazole, and certain HIV medications.',
    classification: 'Proton Pump Inhibitor'
  },
  {
    id: 5,
    name: 'Amoxicillin',
    genericName: 'Amoxicillin',
    symptoms: ['bacterial infection', 'throat infection', 'ear infection', 'urinary tract infection'],
    uses: 'Antibiotic used to treat bacterial infections including ear infections, throat infections, and urinary tract infections.',
    dosage: 'Usual adult dose: 250-500 mg every 8 hours or 500-875 mg every 12 hours.',
    sideEffects: ['Nausea', 'Diarrhea', 'Rash', 'Vomiting', 'Allergic reactions'],
    precautions: 'Not recommended for patients allergic to penicillin. Inform doctor about allergy history.',
    interactions: 'May reduce effectiveness of oral contraceptives. Can interact with methotrexate.',
    classification: 'Antibiotic (Penicillin)'
  },
  {
    id: 6,
    name: 'Antihistamine (Cetirizine)',
    genericName: 'Cetirizine',
    symptoms: ['allergy', 'itching', 'runny nose', 'sneezing', 'watery eyes', 'rash'],
    uses: 'Used to relieve allergy symptoms including itching, sneezing, watery eyes, and runny nose.',
    dosage: 'Usual adult dose: 5-10 mg once daily. May be taken as needed.',
    sideEffects: ['Drowsiness', 'Dry mouth', 'Headache', 'Fatigue'],
    precautions: 'May cause drowsiness. Avoid driving or operating machinery. Use with caution in kidney disease.',
    interactions: 'May enhance effects of alcohol and other CNS depressants.',
    classification: 'Antihistamine'
  },
  {
    id: 7,
    name: 'Metformin',
    genericName: 'Metformin',
    symptoms: ['diabetes', 'high blood sugar'],
    uses: 'Used to control blood sugar levels in type 2 diabetes. Helps improve how the body uses insulin.',
    dosage: 'Usual adult dose: 500 mg once or twice daily with meals, may increase gradually up to 2000 mg daily.',
    sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset', 'Metallic taste', 'Vitamin B12 deficiency'],
    precautions: 'Avoid with severe kidney disease, liver disease, or heart failure. Monitor kidney function regularly.',
    interactions: 'May interact with certain medications and contrast dyes used in imaging procedures.',
    classification: 'Antidiabetic'
  },
  {
    id: 8,
    name: 'Lisinopril',
    genericName: 'Lisinopril',
    symptoms: ['high blood pressure', 'hypertension', 'heart failure'],
    uses: 'Used to treat high blood pressure and heart failure. Helps relax blood vessels and improve heart function.',
    dosage: 'Usual adult dose: 10 mg once daily, may be adjusted based on response.',
    sideEffects: ['Dizziness', 'Cough', 'Fatigue', 'Headache', 'Hyperkalemia'],
    precautions: 'Not recommended in pregnancy. Monitor kidney function and potassium levels regularly.',
    interactions: 'May interact with potassium supplements, NSAIDs, and other blood pressure medications.',
    classification: 'ACE Inhibitor'
  },
];

export function Medication() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [results, setResults] = useState<Medication[]>([]);
  const [selectedMed, setSelectedMed] = useState<Medication | null>(null);

  const allSymptoms = Array.from(new Set(medicationsDatabase.flatMap(m => m.symptoms))).sort();

  const handleSearch = () => {
    let filtered = medicationsDatabase;

    if (searchTerm) {
      filtered = filtered.filter(med =>
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.uses.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSymptoms.length > 0) {
      filtered = filtered.filter(med =>
        selectedSymptoms.some(symptom =>
          med.symptoms.includes(symptom.toLowerCase())
        )
      );
    }

    setResults(filtered);
  };

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  return (
    <div className="pt-20 min-h-screen pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Medication Search</h1>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Search Medications</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by medication name or condition..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-900 mb-3">Filter by Symptoms</label>
            <div className="flex flex-wrap gap-2">
              {allSymptoms.map(symptom => (
                <button
                  key={symptom}
                  onClick={() => toggleSymptom(symptom)}
                  className={`px-4 py-2 rounded-full font-semibold transition ${
                    selectedSymptoms.includes(symptom)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {symptom.charAt(0).toUpperCase() + symptom.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSearch}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
          >
            Search Medications
          </button>
        </div>

        {/* Results Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map(med => (
            <div
              key={med.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden cursor-pointer"
              onClick={() => setSelectedMed(med)}
            >
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{med.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{med.genericName}</p>
                <div className="mb-4">
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {med.classification}
                  </span>
                </div>
                <p className="text-gray-700 text-sm mb-4">{med.uses.substring(0, 100)}...</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedMed(med);
                  }}
                  className="w-full py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {results.length === 0 && (searchTerm || selectedSymptoms.length > 0) && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No medications found. Try adjusting your search.</p>
          </div>
        )}

        {results.length === 0 && !searchTerm && selectedSymptoms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Start by searching for a medication or selecting symptoms above.</p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedMed && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-bold">{selectedMed.name}</h2>
                <p className="text-blue-100 mt-1">{selectedMed.genericName}</p>
              </div>
              <button
                onClick={() => setSelectedMed(null)}
                className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Classification</h3>
                <p className="text-gray-700 bg-blue-50 px-4 py-2 rounded-lg inline-block">{selectedMed.classification}</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Uses</h3>
                <p className="text-gray-700">{selectedMed.uses}</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Symptoms Treated</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMed.symptoms.map(symptom => (
                    <span key={symptom} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                      {symptom.charAt(0).toUpperCase() + symptom.slice(1)}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Dosage</h3>
                <p className="text-gray-700 bg-yellow-50 px-4 py-3 rounded-lg border-l-4 border-yellow-500">{selectedMed.dosage}</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Side Effects</h3>
                <ul className="space-y-2">
                  {selectedMed.sideEffects.map((effect, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-700">
                      <span className="text-red-500 font-bold mt-1">•</span>
                      <span>{effect}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Precautions</h3>
                <p className="text-gray-700 bg-orange-50 px-4 py-3 rounded-lg border-l-4 border-orange-500">{selectedMed.precautions}</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Drug Interactions</h3>
                <p className="text-gray-700 bg-red-50 px-4 py-3 rounded-lg border-l-4 border-red-500">{selectedMed.interactions}</p>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Disclaimer:</strong> This information is for educational purposes only. Always consult with your healthcare provider before taking any medication.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
