import { Pill, Shield, Clock, Users } from 'lucide-react';

export function Home() {
  return (
    <div className="pt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Welcome Section */}
        <section className="py-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Welcome to Med AI Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your trusted companion for accurate drug recommendations. Get personalized medication suggestions based on your symptoms and medical history.
          </p>
        </section>

        {/* Features */}
        <section className="py-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition border-l-4 border-blue-600">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mb-4">
                <Pill className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Medication Search</h3>
              <p className="text-gray-600">Search for medications by name, symptom, or medical condition. Get detailed information about each drug.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition border-l-4 border-green-600">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 mb-4">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">24/7 Chatbot</h3>
              <p className="text-gray-600">Ask our AI-powered chatbot any medication-related questions anytime, anywhere. Instant responses available.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition border-l-4 border-purple-600">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 mb-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">User Profile</h3>
              <p className="text-gray-600">Maintain your medical profile with health history, allergies, and medical reports for better recommendations.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition border-l-4 border-red-600">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 mb-4">
                <Shield className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Secure & Safe</h3>
              <p className="text-gray-600">Your medical data is encrypted and kept completely private. We follow all healthcare privacy standards.</p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-12 bg-white rounded-xl p-8 shadow-md">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How to Use Med AI Assistant</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-xl mx-auto mb-4">1</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Complete Your Profile</h3>
              <p className="text-gray-600">Add your medical history, allergies, and health information to get personalized recommendations.</p>
            </div>
            <div className="text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-xl mx-auto mb-4">2</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Search or Describe Symptoms</h3>
              <p className="text-gray-600">Use the medication search or describe your symptoms to find suitable medications.</p>
            </div>
            <div className="text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-xl mx-auto mb-4">3</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Get Recommendations</h3>
              <p className="text-gray-600">Receive accurate medication recommendations based on your symptoms and health profile.</p>
            </div>
            <div className="text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-xl mx-auto mb-4">4</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Learn More</h3>
              <p className="text-gray-600">View detailed information about medications including dosage, side effects, and precautions.</p>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Choose Med AI Assistant?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">✓ Accurate Information</h3>
              <p className="text-gray-700">Our database contains verified information about thousands of medications, regularly updated with the latest medical research.</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">✓ Personalized Recommendations</h3>
              <p className="text-gray-700">Get suggestions tailored to your medical history, age, gender, and allergies for safer choices.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">✓ Easy to Use</h3>
              <p className="text-gray-700">Our intuitive interface makes it simple for anyone to search for medications and get information quickly.</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">✓ Always Available</h3>
              <p className="text-gray-700">Access our services 24/7 from any device. Get answers to your medication questions anytime.</p>
            </div>
          </div>
        </section>

        {/* Important Notice */}
        <section className="py-12 bg-yellow-50 border-l-4 border-yellow-500 rounded-xl p-8 mb-12">
          <h3 className="text-xl font-bold text-gray-900 mb-4">⚠️ Important Disclaimer</h3>
          <p className="text-gray-700">
            Med AI Assistant is an informational tool designed to help you understand medications. It should not replace professional medical advice from a qualified healthcare provider. Always consult with your doctor or pharmacist before starting any new medication or changing your current treatment plan.
          </p>
        </section>
      </div>
    </div>
  );
}
