import React, { useState } from 'react';
import TextInput from './components/TextInput';
import VibeGauge from './components/VibeGauge';
import { analyzeMessageVibe } from './services/api';
import { MessageSquare, ShieldCheck, Zap } from 'lucide-react';

function App() {
  const [vibeData, setVibeData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (message, perspective) => {
    setLoading(true);
    try {
      const data = await analyzeMessageVibe(message, perspective);
      setVibeData(data);
    } catch (error) {
      alert("Backend is not responding. Make sure your Node server is running!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-10 text-center">
        <h1 className="text-4xl font-black text-slate-900 mb-2 flex justify-center items-center gap-2">
          <Zap className="text-blue-600" fill="currentColor" /> VibeTalk
        </h1>
        <p className="text-slate-500 font-medium">Smart Conversation & Perception Assistant</p>
      </header>

      <main className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Left Side: Input */}
        <section>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <MessageSquare size={20} /> Input Message
          </h2>
          <TextInput onAnalyze={handleAnalyze} />
          {loading && <p className="mt-4 text-blue-600 animate-pulse font-medium">AI is reading the vibe...</p>}
        </section>

        {/* Right Side: Results */}
        <section>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <ShieldCheck size={20} /> Perception Analysis
          </h2>
          
          {vibeData ? (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in duration-500">
              <VibeGauge label="Warmth" score={vibeData.warmth} colorClass="bg-orange-400" />
              <VibeGauge label="Confidence" score={vibeData.confidence} colorClass="bg-blue-500" />
              <VibeGauge label="Aggression" score={vibeData.aggression} colorClass="bg-red-500" />

              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="font-bold text-gray-800 mb-2">Message Improver:</h3>
                <p className="p-4 bg-green-50 text-green-800 rounded-lg italic border border-green-100">
                  "{vibeData.improved}"
                </p>
              </div>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl text-gray-400">
              Enter a message to see the vibe scores.
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;