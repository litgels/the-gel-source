"use client";

import { useState } from "react";

const steps = [
  { id: 1, title: "Your brand" },
  { id: 2, title: "Creative direction" },
  { id: 3, title: "Project requirements" },
  { id: 4, title: "Your collection brief" },
];

export default function DesignConcierge() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    stage: "",
    brandName: "",
    audience: "",
    aesthetic: "",
    inspiration: "",
    service: "",
    packaging: "",
    units: "",
    designs: "",
    budget: "",
    launch: "",
  });

  const update = (field: string, value: string) => setData({ ...data, [field]: value });

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
      <div className="flex justify-between mb-8 text-xs tracking-widest text-stone-400">
        {steps.map((s) => (
          <span key={s.id} className={step === s.id ? "text-stone-900 font-medium" : ""}>
            {s.id.toString().padStart(2, "0")} / {s.title}
          </span>
        ))}
      </div>

      {step === 1 && (
        <div>
          <p className="text-xs tracking-widest text-stone-400 mb-2">THE CONSULTATION · STEP 01 / 04</p>
          <h3 className="font-serif text-2xl mb-6">Let's get to know your brand.</h3>
          <p className="text-stone-600 mb-6">Where are you in your journey?</p>
          <div className="space-y-3 mb-6">
            {["I'm launching a new nail brand", "I own an established nail brand", "I'm developing a custom collection", "I'm exploring manufacturing options"].map((opt) => (
              <label key={opt} className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="stage" checked={data.stage === opt} onChange={() => update("stage", opt)} />
                <span>{opt}</span>
              </label>
            ))}
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Brand or working name</label>
              <input className="w-full border border-stone-300 px-3 py-2 rounded" value={data.brandName} onChange={(e) => update("brandName", e.target.value)} placeholder="Your brand name" />
            </div>
            <div>
              <label className="block text-sm mb-1">Who are you designing for?</label>
              <input className="w-full border border-stone-300 px-3 py-2 rounded" value={data.audience} onChange={(e) => update("audience", e.target.value)} placeholder="Your audience" />
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <p className="text-xs tracking-widest text-stone-400 mb-2">THE CONSULTATION · STEP 02 / 04</p>
          <h3 className="font-serif text-2xl mb-6">Creative direction.</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Aesthetic</label>
              <select className="w-full border border-stone-300 px-3 py-2 rounded" value={data.aesthetic} onChange={(e) => update("aesthetic", e.target.value)}>
                <option value="">Select an aesthetic</option>
                <option>Quiet luxury / neutral</option>
                <option>Bold & playful</option>
                <option>Mineral & earthy</option>
                <option>Romantic & soft</option>
                <option>Modern minimal</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Inspiration</label>
              <textarea className="w-full border border-stone-300 px-3 py-2 rounded h-24" value={data.inspiration} onChange={(e) => update("inspiration", e.target.value)} placeholder="Sheer blush and fine champagne accents..." />
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <p className="text-xs tracking-widest text-stone-400 mb-2">THE CONSULTATION · STEP 03 / 04</p>
          <h3 className="font-serif text-2xl mb-6">Project requirements.</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Service</label>
              <select className="w-full border border-stone-300 px-3 py-2 rounded" value={data.service} onChange={(e) => update("service", e.target.value)}>
                <option value="">Select a service</option>
                <option>Private label & OEM</option>
                <option>Custom design</option>
                <option>Korean sourcing</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Packaging</label>
              <input className="w-full border border-stone-300 px-3 py-2 rounded" value={data.packaging} onChange={(e) => update("packaging", e.target.value)} placeholder="Custom branded packaging" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Total units</label>
                <input className="w-full border border-stone-300 px-3 py-2 rounded" value={data.units} onChange={(e) => update("units", e.target.value)} placeholder="5000" />
              </div>
              <div>
                <label className="block text-sm mb-1">Design count</label>
                <input className="w-full border border-stone-300 px-3 py-2 rounded" value={data.designs} onChange={(e) => update("designs", e.target.value)} placeholder="10" />
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1">Budget</label>
              <input className="w-full border border-stone-300 px-3 py-2 rounded" value={data.budget} onChange={(e) => update("budget", e.target.value)} placeholder="To be discussed" />
            </div>
            <div>
              <label className="block text-sm mb-1">Target launch</label>
              <input className="w-full border border-stone-300 px-3 py-2 rounded" value={data.launch} onChange={(e) => update("launch", e.target.value)} placeholder="Exploring spring launch" />
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div>
          <p className="text-xs tracking-widest text-stone-400 mb-2">THE CONSULTATION · STEP 04 / 04</p>
          <h3 className="font-serif text-2xl mb-6">Your collection brief.</h3>
          <div className="bg-stone-50 p-6 rounded-lg space-y-2 text-sm">
            <p><strong>Stage:</strong> {data.stage || "—"}</p>
            <p><strong>Brand:</strong> {data.brandName || "—"}</p>
            <p><strong>Audience:</strong> {data.audience || "—"}</p>
            <p><strong>Aesthetic:</strong> {data.aesthetic || "—"}</p>
            <p><strong>Inspiration:</strong> {data.inspiration || "—"}</p>
            <p><strong>Service:</strong> {data.service || "—"}</p>
            <p><strong>Packaging:</strong> {data.packaging || "—"}</p>
            <p><strong>Units:</strong> {data.units || "—"} · Designs: {data.designs || "—"}</p>
            <p><strong>Budget:</strong> {data.budget || "—"}</p>
            <p><strong>Launch:</strong> {data.launch || "—"}</p>
          </div>
          <p className="text-xs text-stone-400 mt-4">This is a preview brief. In production, this would be sent to our team for review.</p>
        </div>
      )}

      <div className="flex justify-between mt-8">
        {step > 1 && (
          <button onClick={() => setStep(step - 1)} className="px-6 py-2 border border-stone-300 rounded hover:bg-stone-50">
            Back
          </button>
        )}
        <div className="flex-1" />
        {step < 4 ? (
          <button onClick={() => setStep(step + 1)} className="px-6 py-2 bg-stone-900 text-white rounded hover:bg-stone-800">
            Continue
          </button>
        ) : (
          <button onClick={() => setStep(1)} className="px-6 py-2 bg-stone-900 text-white rounded hover:bg-stone-800">
            Start over
          </button>
        )}
      </div>
    </div>
  );
}
