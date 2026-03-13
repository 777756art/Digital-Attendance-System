import { useState } from 'react';
import { User, Save, Edit2 } from 'lucide-react';

interface ProfileProps {
  currentUser: any;
  setCurrentUser: (user: any) => void;
}

export function Profile({ currentUser, setCurrentUser }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: currentUser?.firstName || '',
    lastName: currentUser?.lastName || '',
    email: currentUser?.email || '',
    age: currentUser?.profile?.age || '',
    gender: currentUser?.profile?.gender || '',
    bloodType: currentUser?.profile?.bloodType || '',
    allergies: currentUser?.profile?.allergies?.join(', ') || '',
    medicalHistory: currentUser?.profile?.medicalHistory?.join(', ') || '',
  });

  const [allergiesList, setAllergiesList] = useState<string[]>(currentUser?.profile?.allergies || []);
  const [medicalHistoryList, setMedicalHistoryList] = useState<string[]>(currentUser?.profile?.medicalHistory || []);
  const [newAllergy, setNewAllergy] = useState('');
  const [newMedicalHistory, setNewMedicalHistory] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addAllergy = () => {
    if (newAllergy.trim() && !allergiesList.includes(newAllergy.trim())) {
      setAllergiesList([...allergiesList, newAllergy.trim()]);
      setNewAllergy('');
    }
  };

  const removeAllergy = (allergy: string) => {
    setAllergiesList(allergiesList.filter(a => a !== allergy));
  };

  const addMedicalHistory = () => {
    if (newMedicalHistory.trim() && !medicalHistoryList.includes(newMedicalHistory.trim())) {
      setMedicalHistoryList([...medicalHistoryList, newMedicalHistory.trim()]);
      setNewMedicalHistory('');
    }
  };

  const removeMedicalHistory = (history: string) => {
    setMedicalHistoryList(medicalHistoryList.filter(h => h !== history));
  };

  const handleSave = () => {
    const updatedUser = {
      ...currentUser,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      profile: {
        age: formData.age,
        gender: formData.gender,
        bloodType: formData.bloodType,
        allergies: allergiesList,
        medicalHistory: medicalHistoryList,
      },
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    // Update in users list
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map((u: any) => u.id === currentUser.id ? updatedUser : u);
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    setIsEditing(false);
    setSuccessMessage('Profile updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="pt-20 min-h-screen pb-12">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">My Profile</h1>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            <Edit2 size={20} />
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        {successMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg mb-6">
            {successMessage}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Profile Picture and Basic Info */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white mx-auto mb-4">
                <User size={48} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {formData.firstName} {formData.lastName}
              </h2>
              <p className="text-gray-600 mt-2">{formData.email}</p>
              <div className="mt-6 pt-6 border-t space-y-3">
                <div className="text-left">
                  <p className="text-sm text-gray-600">Age</p>
                  <p className="text-lg font-semibold text-gray-900">{formData.age || 'Not provided'}</p>
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-600">Gender</p>
                  <p className="text-lg font-semibold text-gray-900">{formData.gender || 'Not provided'}</p>
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-600">Blood Type</p>
                  <p className="text-lg font-semibold text-gray-900">{formData.bloodType || 'Not provided'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Detailed Form */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-8">
              {isEditing ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Age</label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        placeholder="Your age"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Gender</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Blood Type</label>
                      <select
                        name="bloodType"
                        value={formData.bloodType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="">Select</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                      </select>
                    </div>
                  </div>

                  {/* Allergies */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Allergies</label>
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        value={newAllergy}
                        onChange={(e) => setNewAllergy(e.target.value)}
                        placeholder="Add allergy (e.g., Penicillin)"
                        onKeyPress={(e) => e.key === 'Enter' && addAllergy()}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      />
                      <button
                        onClick={addAllergy}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {allergiesList.map((allergy, idx) => (
                        <div key={idx} className="bg-red-100 text-red-800 px-4 py-2 rounded-full flex items-center gap-2">
                          <span>{allergy}</span>
                          <button
                            onClick={() => removeAllergy(allergy)}
                            className="text-red-600 hover:text-red-900 font-bold"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Medical History */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Medical History</label>
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        value={newMedicalHistory}
                        onChange={(e) => setNewMedicalHistory(e.target.value)}
                        placeholder="Add condition (e.g., Diabetes)"
                        onKeyPress={(e) => e.key === 'Enter' && addMedicalHistory()}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      />
                      <button
                        onClick={addMedicalHistory}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {medicalHistoryList.map((history, idx) => (
                        <div key={idx} className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full flex items-center gap-2">
                          <span>{history}</span>
                          <button
                            onClick={() => removeMedicalHistory(history)}
                            className="text-yellow-600 hover:text-yellow-900 font-bold"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <button
                      onClick={handleSave}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
                    >
                      <Save size={20} />
                      Save Changes
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="flex-1 py-3 bg-gray-300 text-gray-900 rounded-lg font-semibold hover:bg-gray-400 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-600">Allergies</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {allergiesList.length > 0 ? (
                        allergiesList.map((allergy, idx) => (
                          <span key={idx} className="bg-red-100 text-red-800 px-4 py-2 rounded-full">
                            {allergy}
                          </span>
                        ))
                      ) : (
                        <p className="text-gray-600">No allergies recorded</p>
                      )}
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-sm font-semibold text-gray-600">Medical History</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {medicalHistoryList.length > 0 ? (
                        medicalHistoryList.map((history, idx) => (
                          <span key={idx} className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full">
                            {history}
                          </span>
                        ))
                      ) : (
                        <p className="text-gray-600">No medical history recorded</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg mt-6">
                    <p className="text-sm text-gray-700">
                      <strong>Account Created:</strong> {new Date(currentUser?.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
