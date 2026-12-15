"use client";

import { useState } from "react";

const sampleBrief = {
  brand: "Sample Beauty Co.",
  status: "Awaiting review",
  stage: "Launching a new nail brand",
  audience: "Beauty customers looking for elevated at-home manicures",
  aesthetic: "Quiet luxury / neutral",
  inspiration: "Sheer blush and fine champagne accents",
  service: "Private label & OEM",
  packaging: "Custom branded packaging",
  units: "5000",
  designs: "10",
  budget: "To be discussed",
  launch: "Exploring spring launch",
};

export default function StudioAssistant() {
  const [reviewed, setReviewed] = useState(false);
  const [showDraft, setShowDraft] = useState(false);

  return (
    <div className="bg-stone-900 text-stone-100 rounded-2xl p-8">
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-xs tracking-widest text-stone-500">THE GEL SOURCE / STUDIO</p>
          <p className="text-xs tracking-widest text-stone-500">DEMO WORKSPACE</p>
        </div>
        <div className="text-right text-sm">
          <p><span className="text-2xl font-serif">1</span> Demo inquiries</p>
          <p><span className="text-2xl font-serif">1</span> Awaiting review</p>
          <p><span className="text-2xl font-serif">0</span> Sent proposals</p>
        </div>
      </div>

      <div className="border border-stone-700 rounded-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium">{sampleBrief.brand}</h3>
          <span className="text-xs px-2 py-1 bg-amber-900/50 text-amber-200 rounded">{reviewed ? "Reviewed" : sampleBrief.status}</span>
        </div>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-stone-300">
          <p><span className="text-stone-500">Stage</span> · {sampleBrief.stage}</p>
          <p><span className="text-stone-500">Audience</span> · {sampleBrief.audience}</p>
          <p><span className="text-stone-500">Aesthetic</span> · {sampleBrief.aesthetic}</p>
          <p><span className="text-stone-500">Inspiration</span> · {sampleBrief.inspiration}</p>
          <p><span className="text-stone-500">Service</span> · {sampleBrief.service}</p>
          <p><span className="text-stone-500">Packaging</span> · {sampleBrief.packaging}</p>
          <p><span className="text-stone-500">Total units</span> · {sampleBrief.units}</p>
          <p><span className="text-stone-500">Design count</span> · {sampleBrief.designs}</p>
          <p><span className="text-stone-500">Budget</span> · {sampleBrief.budget}</p>
          <p><span className="text-stone-500">Target launch</span> · {sampleBrief.launch}</p>
        </div>
        <div className="mt-6 pt-4 border-t border-stone-700">
          <p className="text-xs text-stone-500 mb-2">Suggested next action</p>
          <p className="text-sm text-stone-300 mb-4">Your proposed collection averages approximately 500 units per design. Confirm the design mix, packaging, applicable minimums and timeline before requesting a quote.</p>
          <div className="flex gap-3">
            <button onClick={() => setShowDraft(!showDraft)} className="px-4 py-2 border border-stone-600 text-sm rounded hover:bg-stone-800">
              {showDraft ? "Hide" : "Prepare"} response draft
            </button>
            <button onClick={() => setReviewed(true)} className="px-4 py-2 bg-stone-100 text-stone-900 text-sm rounded hover:bg-white">
              Mark reviewed
            </button>
          </div>
          {showDraft && (
            <div className="mt-4 p-4 bg-stone-800 rounded text-sm text-stone-300">
              <p className="font-medium text-stone-100 mb-2">Draft response</p>
              <p>Thank you for sharing your collection vision for Sample Beauty Co. We'd love to explore a quiet luxury direction with sheer blush and champagne accents. Let's schedule a call to review design count, packaging options, and timeline for your spring launch.</p>
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-stone-500">This prototype uses fixed rules and templates rather than live AI. Production launch will require private authentication, secure client records, and approved usage limits. No supplier pricing or confidential manufacturing terms appear here.</p>
    </div>
  );
}
