
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [summary, setSummary] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'vorster2027') {
      setIsLoggedIn(true);
    }
  };

  const generateAIBrief = async () => {
    const messages = ["Aunt Marie is excited", "Grandma is coming", "The cousins are hyped"];
    const brief = await geminiService.summarizeGuestbook(messages);
    setSummary(brief);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black p-6">
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-stone-900 border border-gold p-8 rounded shadow-2xl">
          <h2 className="text-xl font-serif text-gold mb-6 text-center uppercase tracking-widest">Admin Access</h2>
          <input 
            type="password" 
            placeholder="Enter Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border border-gold/30 p-3 text-sm focus:outline-none focus:border-gold mb-4"
          />
          <button className="w-full py-3 bg-gold text-black uppercase font-bold text-xs tracking-widest">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl font-serif text-gold italic">Admin Dashboard</h2>
        <button onClick={() => setIsLoggedIn(false)} className="text-[10px] uppercase tracking-widest text-gray-500">Sign Out</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-stone-900 p-6 border border-gold/20 rounded-lg text-center">
          <p className="text-xs uppercase tracking-widest text-gold mb-2">Total RSVPs</p>
          <p className="text-4xl font-serif">42</p>
        </div>
        <div className="bg-stone-900 p-6 border border-gold/20 rounded-lg text-center">
          <p className="text-xs uppercase tracking-widest text-green-500 mb-2">Attending</p>
          <p className="text-4xl font-serif">38</p>
        </div>
        <div className="bg-stone-900 p-6 border border-gold/20 rounded-lg text-center">
          <p className="text-xs uppercase tracking-widest text-red-500 mb-2">Declined</p>
          <p className="text-4xl font-serif">4</p>
        </div>
      </div>

      <div className="bg-stone-900 p-8 border border-gold/20 rounded-lg mb-12">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-serif text-gold text-xl">Guestbook Insight (AI)</h3>
          <button 
            onClick={generateAIBrief}
            className="text-[10px] border border-gold px-4 py-1 rounded text-gold uppercase hover:bg-gold hover:text-black"
          >
            Generate Brief
          </button>
        </div>
        <p className="text-gray-300 italic text-sm leading-relaxed">
          {summary || "Click to see a summarized view of your guests' messages."}
        </p>
      </div>

      <div className="overflow-x-auto bg-stone-900 border border-gold/20 rounded-lg">
        <table className="w-full text-left text-xs uppercase tracking-widest">
          <thead>
            <tr className="border-b border-gold/20 text-gold bg-stone-800">
              <th className="p-4">Name</th>
              <th className="p-4">Status</th>
              <th className="p-4">Dietary</th>
              <th className="p-4">Guests</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold/10">
            <tr>
              <td className="p-4">John Smith</td>
              <td className="p-4 text-green-500">Accepted</td>
              <td className="p-4">None</td>
              <td className="p-4">2</td>
            </tr>
            <tr>
              <td className="p-4">Jane Doe</td>
              <td className="p-4 text-red-500">Declined</td>
              <td className="p-4">Vegan</td>
              <td className="p-4">0</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;
