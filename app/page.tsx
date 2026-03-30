'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

const accent = 'indigo';
const aColors: Record<string, string> = {
  rose: 'border-rose-500 focus:ring-rose-500', sky: 'border-sky-500 focus:ring-sky-500',
  green: 'border-green-500 focus:ring-green-500', amber: 'border-amber-500 focus:ring-amber-500',
  indigo: 'border-indigo-500 focus:ring-indigo-500', purple: 'border-purple-500 focus:ring-purple-500',
  teal: 'border-teal-500 focus:ring-teal-500', red: 'border-red-500 focus:ring-red-500',
  blue: 'border-blue-500 focus:ring-blue-500', fuchsia: 'border-fuchsia-500 focus:ring-fuchsia-500',
};
const aText: Record<string, string> = {
  rose: 'text-rose-400', sky: 'text-sky-400', green: 'text-green-400', amber: 'text-amber-400',
  indigo: 'text-indigo-400', purple: 'text-purple-400', teal: 'text-teal-400', red: 'text-red-400',
  blue: 'text-blue-400', fuchsia: 'text-fuchsia-400',
};
const aBg: Record<string, string> = {
  rose: 'bg-rose-500', sky: 'bg-sky-500', green: 'bg-green-500', amber: 'bg-amber-500',
  indigo: 'bg-indigo-500', purple: 'bg-purple-500', teal: 'bg-teal-500', red: 'bg-red-500',
  blue: 'bg-blue-500', fuchsia: 'bg-fuchsia-500',
};

export default function CorporateWellnessPage() {
  const [companySize, setCompanySize] = useState('50–200 employees');
  const [industry, setIndustry] = useState('');
  const [focus, setFocus] = useState('');
  const [budget, setBudget] = useState('');
  const [goals, setGoals] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setError(''); setLoading(true); setOutput('');
    const prompt = `Design a comprehensive corporate wellness program and HR health benefit guide for:
- Company Size: ${companySize}
- Industry: ${industry || 'General'}
- Wellness Focus Areas: ${focus || 'Mental health, physical fitness, work-life balance'}
- Budget Tier: ${budget || 'Mid-range budget'}
- Program Goals: ${goals || 'Improve employee retention, reduce healthcare costs, boost productivity'}

Include: program structure and components, mental health initiatives, physical wellness offerings, ergonomic workplace design, nutrition and healthy eating programs, stress management resources, leadership wellness modeling, ROI analysis framework, HR policy recommendations, and employee engagement strategies.`;
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.content);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className={`inline-block px-4 py-1.5 rounded-full ${aBg[accent]} bg-opacity-20 border border-${accent}-500/30 mb-4`}>
            <span className={`text-sm font-medium ${aText[accent]}`}>HR & People Analytics</span>
          </div>
          <h1 className="text-4xl font-bold mb-3">Corporate Wellness Program</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Build a comprehensive, evidence-based corporate wellness program tailored to your organization's size, culture, and budget.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 space-y-5">
            <h2 className={`text-lg font-semibold ${aText[accent]} border-b border-gray-700 pb-2`}>Organization Profile</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Company Size</label>
                <select value={companySize} onChange={e => setCompanySize(e.target.value)}
                  className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ${aColors[accent]} transition`}>
                  <option>1–20 employees</option><option>20–50 employees</option><option>50–200 employees</option>
                  <option>200–500 employees</option><option>500–2000 employees</option><option>2000+ employees</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Industry</label>
                <input type="text" value={industry} onChange={e => setIndustry(e.target.value)} placeholder="e.g., Tech, Finance, Healthcare"
                  className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${aColors[accent]} transition`} />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Primary Wellness Focus Areas</label>
              <input type="text" value={focus} onChange={e => setFocus(e.target.value)} placeholder="e.g., Mental health, ergonomics, preventive care"
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${aColors[accent]} transition`} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Budget Tier</label>
                <select value={budget} onChange={e => setBudget(e.target.value)}
                  className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ${aColors[accent]} transition`}>
                  <option value="">Select budget...</option>
                  <option>Low (under $500/employee/year)</option><option>Mid ($500–$1500/employee/year)</option>
                  <option>High ($1500–$3000/employee/year)</option><option>Premium ($3000+/employee/year)</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Program Goals</label>
              <textarea value={goals} onChange={e => setGoals(e.target.value)} rows={3} placeholder="What does the company hope to achieve? (e.g., reduce sick days, improve retention, boost morale)"
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${aColors[accent]} transition resize-none`} />
            </div>
            {error && <div className="bg-red-900/30 border border-red-700/50 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
            <button onClick={handleGenerate} disabled={loading}
              className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-200 ${loading ? 'bg-gray-700 cursor-not-allowed' : `${aBg[accent]} hover:opacity-90 hover:scale-[1.01] active:scale-[0.99]`}`}>
              {loading ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating...</span> : '🏢 Generate Wellness Program'}
            </button>
          </div>
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 flex flex-col">
            <h2 className={`text-lg font-semibold ${aText[accent]} border-b border-gray-700 pb-2 mb-4`}>Your Wellness Program</h2>
            <div className="flex-1 overflow-auto">
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              : <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <svg className="w-16 h-16 mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                  <p className="text-center text-sm">Your wellness program<br/>will appear here.</p>
                </div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
