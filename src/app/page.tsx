"use client";
import { useState } from "react";

function Page() {
  const [chefName, setChefName] = useState("");
  const [specialty, setSpecialty] = useState("Modern American");
  const [style, setStyle] = useState("Fine Dining");
  const accent = "emerald";
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!chefName.trim()) { setError("Please enter a chef name."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chefName, specialty, style }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-bold mb-3 bg-gradient-to-r from-${accent}-400 to-${accent}-600 bg-clip-text text-transparent`}>AI Chef Brand Generator</h1>
        <p className="text-gray-400 text-sm">Create a complete personal brand identity for chefs and culinary professionals</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Chef Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Chef Name *</label>
            <input value={chefName} onChange={e => setChefName(e.target.value)} placeholder="e.g., Marcus Rivera, Yuki Tanaka" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Culinary Specialty</label>
            <select value={specialty} onChange={e => setSpecialty(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-emerald-500">
              <option>Modern American</option><option>French</option><option>Italian</option><option>Japanese</option><option>Mexican</option><option>Indian</option><option>Mediterranean</option><option>Fusion</option><option>Pastry/Baking</option><option>Plant-Based</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Restaurant Style</label>
            <select value={style} onChange={e => setStyle(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-emerald-500">
              <option>Fine Dining</option><option>Casual Dining</option><option>Fast Casual</option><option>Food Truck</option><option>Private Chef</option><option>Catering</option><option>Content Creator</option>
            </select>
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={handleGenerate} disabled={loading} className={`px-8 py-3 rounded-lg font-semibold text-white ${loading ? 'bg-emerald-700 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 transition-all'}`}>
          {loading ? "Building Brand..." : "Generate Brand Identity"}
        </button>
      </div>
      {error && <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">{error}</div>}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Chef Brand Identity</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
