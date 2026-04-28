import React, { useState } from 'react';
import { Send, UserCircle } from 'lucide-react'; // Using Lucide for nice icons

const TextInput = ({ onAnalyze }) => {
  const [text, setText] = useState('');
  const [perspective, setPerspective] = useState('Friend');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text, perspective);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <form onSubmit={handleSubmit}>
        {/* Perspective Selector */}
        <div className="flex items-center gap-2 mb-4">
          <UserCircle className="text-blue-500" size={20} />
          <label className="text-sm font-medium text-gray-600">I am talking to my:</label>
          <select 
            value={perspective}
            onChange={(e) => setPerspective(e.target.value)}
            className="text-sm bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-blue-400 p-1 font-bold text-blue-600"
          >
            <option value="Friend">Friend</option>
            <option value="Boss">Boss</option>
            <option value="Partner">Partner</option>
            <option value="Stranger">Stranger</option>
          </select>
        </div>

        {/* Main Text Input */}
        <textarea
          className="w-full h-40 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none resize-none transition-all"
          placeholder="Type your message here to check the vibe..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* Action Button */}
        <button
          type="submit"
          disabled={!text.trim()}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <Send size={18} />
          Analyze Perception
        </button>
      </form>
    </div>
  );
};

export default TextInput;