
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const RSVP: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    guestCount: 1,
    attending: 'Yes',
    dietVegan: false,
    dietNonDairy: false,
    dietGlutenFree: false,
    dietOther: '',
    accommodation: 'Please select',
    comments: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [thankYouMsg, setThankYouMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    console.log('Submitting RSVP:', formData);
    
    // Get AI Thank You
    const aiMsg = await geminiService.generateThankYouMessage(formData.name);
    setThankYouMsg(aiMsg);
    
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const addToCalendar = () => {
    const title = encodeURIComponent("Jessica & Juan Vorster Wedding");
    const dates = encodeURIComponent("20270702T130000Z/20270703T000000Z");
    const details = encodeURIComponent("Rustic African Winter Wedding. Venue: Bell and Blossom, Montana, Pretoria.");
    const location = encodeURIComponent("721 Klippan Street, Montana, Pretoria");
    window.open(`https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`, '_blank');
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white text-black py-16 px-6 flex flex-col items-center">
        <div className="max-w-xs w-full text-center space-y-12 animate-fade-in pt-10">
          <div className="space-y-4">
            <h2 className="text-[60px] font-serif tracking-[0.05em] leading-[0.8] mb-1 uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>SAVE</h2>
            <div className="flex items-center justify-center gap-2">
               <div className="h-[1px] w-8 bg-black/20"></div>
               <span className="font-cursive text-2xl italic" style={{ fontFamily: "'Great Vibes', cursive" }}>The</span>
               <div className="h-[1px] w-8 bg-black/20"></div>
            </div>
            <h2 className="text-[60px] font-serif tracking-[0.05em] leading-[0.8] uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>DATE</h2>
          </div>

          <div className="space-y-6">
            <p className="text-gray-600 text-[11px] leading-relaxed font-serif px-4">
              Add our special day to your Google Calendar so you can celebrate with us and never miss a moment of our wedding day.
            </p>

            <button 
              onClick={addToCalendar}
              className="w-full py-4 bg-[#1a1a1a] text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full flex items-center justify-center gap-3 hover:bg-black transition-all shadow-lg"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"/></svg>
              Add to Calendar
            </button>
          </div>

          <div className="pt-8 space-y-8">
            <p className="text-gray-600 text-[11px] font-serif italic italic leading-relaxed px-4">
              We can't wait to celebrate with you and look forward to sharing this special day together.
            </p>
            
            <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden border-8 border-white shadow-2xl rotate-1">
              <img 
                src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974&auto=format&fit=crop" 
                alt="Couple" 
                className="w-full h-full object-cover grayscale brightness-95"
              />
            </div>
          </div>

          <button 
            onClick={() => setSubmitted(false)}
            className="text-[9px] uppercase tracking-widest text-[#c39d6f] pt-10 pb-20 hover:text-black transition-colors underline underline-offset-4"
          >
            Update your RSVP
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-32 px-6 max-w-2xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif text-[#c39d6f] italic mb-4">RSVP</h2>
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-gray-400">Kindly respond by May 15th, 2027</p>
          <p className="text-[8px] uppercase tracking-widest text-gray-500 font-bold">We regret no children</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-stone-900/50 p-8 rounded-lg border border-[#c39d6f]/10 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="text-[9px] uppercase tracking-widest text-[#c39d6f] mb-3">Will you attend?</label>
            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => setFormData({...formData, attending: 'Yes'})}
                className={`flex-1 py-3 border ${formData.attending === 'Yes' ? 'bg-[#c39d6f] text-black border-[#c39d6f]' : 'border-[#c39d6f]/30 text-[#c39d6f]'} text-[10px] tracking-widest uppercase rounded font-bold`}
              >
                Yes, with pleasure
              </button>
              <button 
                type="button"
                onClick={() => setFormData({...formData, attending: 'No'})}
                className={`flex-1 py-3 border ${formData.attending === 'No' ? 'bg-stone-800 text-white border-white' : 'border-[#c39d6f]/30 text-[#c39d6f]'} text-[10px] tracking-widest uppercase rounded font-bold`}
              >
                Declined with regret
              </button>
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-[9px] uppercase tracking-widest text-[#c39d6f] mb-2">Full Name</label>
            <input 
              required
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="bg-black border border-[#c39d6f]/30 p-3 text-sm focus:outline-none focus:border-[#c39d6f] transition-colors text-white"
              placeholder="e.g. John Smith"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="text-[9px] uppercase tracking-widest text-[#c39d6f] mb-2">Email Address</label>
            <input 
              required
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="bg-black border border-[#c39d6f]/30 p-3 text-sm focus:outline-none focus:border-[#c39d6f] transition-colors text-white"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-[9px] uppercase tracking-widest text-[#c39d6f] mb-2">Phone Number</label>
            <input 
              required
              type="tel" 
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="bg-black border border-[#c39d6f]/30 p-3 text-sm focus:outline-none focus:border-[#c39d6f] transition-colors text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="text-[9px] uppercase tracking-widest text-[#c39d6f] mb-2">Guests</label>
            <select 
              value={formData.guestCount}
              onChange={(e) => setFormData({...formData, guestCount: parseInt(e.target.value)})}
              className="bg-black border border-[#c39d6f]/30 p-3 text-sm focus:outline-none focus:border-[#c39d6f] transition-colors text-white"
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3+</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-[9px] uppercase tracking-widest text-[#c39d6f] mb-2">Accommodation?</label>
            <select 
              value={formData.accommodation}
              onChange={(e) => setFormData({...formData, accommodation: e.target.value as any})}
              className="bg-black border border-[#c39d6f]/30 p-3 text-sm focus:outline-none focus:border-[#c39d6f] transition-colors text-white"
            >
              <option value="Please select">Please select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
        </div>

        <button 
          disabled={loading}
          type="submit" 
          className="w-full py-4 bg-[#c39d6f] text-black uppercase tracking-[0.2em] font-bold text-xs hover:bg-[#b28c5e] transition-colors disabled:opacity-50 shadow-lg"
        >
          {loading ? 'Processing...' : 'Confirm RSVP'}
        </button>
      </form>
    </div>
  );
};

export default RSVP;
