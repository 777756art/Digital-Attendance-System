import { useNavigate } from 'react-router-dom';
import { Pill, Shield, Clock, Users } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600">
            <Pill className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Med AI Assistant</h1>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 text-gray-700 font-semibold hover:text-blue-600 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20 md:px-12 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Smart Drug Recommendations <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">At Your Fingertips</span>
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Get accurate medication suggestions based on your symptoms. Powered by AI, trusted by thousands of users.
        </p>
        <button
          onClick={() => navigate('/signup')}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-xl transition transform hover:scale-105"
        >
          Get Started Now
        </button>
      </section>

      {/* Features */}
      <section className="px-6 py-16 md:px-12 grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
          <Pill className="h-12 w-12 text-blue-600 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">Accurate Medications</h3>
          <p className="text-gray-600">Get precise drug recommendations based on your symptoms and medical history.</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
          <Clock className="h-12 w-12 text-blue-600 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">24/7 Chatbot</h3>
          <p className="text-gray-600">Get answers to your medication questions anytime, anywhere with our AI chatbot.</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
          <Shield className="h-12 w-12 text-blue-600 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">Secure & Private</h3>
          <p className="text-gray-600">Your medical data is encrypted and kept completely private and secure.</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
          <Users className="h-12 w-12 text-blue-600 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">User Profiles</h3>
          <p className="text-gray-600">Manage your medical history and get personalized recommendations.</p>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-16 md:px-12 bg-white rounded-2xl mx-6 md:mx-12 mb-16">
        <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h3>
        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold mx-auto mb-4">1</div>
            <h4 className="font-bold text-gray-900 mb-2">Sign Up</h4>
            <p className="text-gray-600">Create your account and set up your profile.</p>
          </div>
          <div className="text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold mx-auto mb-4">2</div>
            <h4 className="font-bold text-gray-900 mb-2">Enter Symptoms</h4>
            <p className="text-gray-600">Tell us about your symptoms or search for medications.</p>
          </div>
          <div className="text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold mx-auto mb-4">3</div>
            <h4 className="font-bold text-gray-900 mb-2">Get Results</h4>
            <p className="text-gray-600">Receive accurate medication recommendations instantly.</p>
          </div>
          <div className="text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold mx-auto mb-4">4</div>
            <h4 className="font-bold text-gray-900 mb-2">Learn More</h4>
            <p className="text-gray-600">Get detailed information about each medication.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-8">
        <p>&copy; 2024 Med AI Assistant. All rights reserved. | Made by College Students</p>
      </footer>
    </div>
  );
}
