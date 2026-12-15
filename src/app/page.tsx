"use client";

import { useState } from "react";
import DesignConcierge from "@/components/DesignConcierge";
import StudioAssistant from "@/components/StudioAssistant";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "What are your minimum order quantities?",
      a: "Minimum quantities depend on the product, artwork, packaging and manufacturing requirements. We'll review the applicable minimums with you before you commit."
    },
    {
      q: "Can you develop original designs for my brand?",
      a: "Yes. We can discuss custom creative direction and design development tailored to your collection. Design ownership and exclusivity are agreed in your project terms."
    },
    {
      q: "Do you own a factory in Korea?",
      a: "No. We are a U.S.-based design and sourcing partner working with Korean manufacturing relationships."
    },
    {
      q: "How long does production take, and are samples available?",
      a: "Lead times and sample options vary by project. We confirm what is available with the manufacturing partner before finalizing your order."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="font-serif text-xl tracking-tight">the gel source.</a>
          <div className="hidden md:flex gap-8 text-sm tracking-wide">
            <a href="#expertise" className="hover:text-stone-600">Expertise</a>
            <a href="#product" className="hover:text-stone-600">Product</a>
            <a href="#process" className="hover:text-stone-600">Process</a>
            <a href="#studio" className="hover:text-stone-600">Studio</a>
            <a href="#inquiry" className="hover:text-stone-600">Collaborate</a>
          </div>
          <a href="#inquiry" className="text-sm border border-stone-900 px-4 py-2 hover:bg-stone-900 hover:text-stone-50 transition">Start a project</a>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-500 mb-6">Korean Semi-Cured Gel Nails · B2B</p>
          <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-6">
            Your next nail collection<br />
            <em className="text-stone-600">starts here.</em>
          </h1>
          <p className="text-lg md:text-xl text-stone-600 max-w-2xl mx-auto mb-10">
            Original design. Korean gel expertise. A thoughtful path from your first idea to your own branded collection.
          </p>
          <p className="text-sm tracking-widest text-stone-500">U.S.-BASED PARTNER / MADE IN KOREA</p>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">01 / Our Expertise</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">More than a source.<br /><em>A creative partner.</em></h2>
          <p className="text-lg text-stone-600 max-w-2xl mb-16">
            We help beauty businesses navigate the space between an idea and a finished product, with a founder-led approach to design and sourcing.
          </p>
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <p className="text-xs tracking-widest text-stone-400 mb-3">01 / DESIGN</p>
              <h3 className="font-serif text-2xl mb-3">Custom design</h3>
              <p className="text-stone-600">Build a collection around your brand identity, audience and creative direction. Palettes, finishes and nail art concepts developed with intention.</p>
            </div>
            <div>
              <p className="text-xs tracking-widest text-stone-400 mb-3">02 / DEVELOPMENT</p>
              <h3 className="font-serif text-2xl mb-3">Private label & OEM</h3>
              <p className="text-stone-600">Develop semi-cured gel nail products under your own brand with Korean manufacturing partners, with specifications and packaging coordinated for your brand.</p>
            </div>
            <div>
              <p className="text-xs tracking-widest text-stone-400 mb-3">03 / SOURCING</p>
              <h3 className="font-serif text-2xl mb-3">Korean sourcing</h3>
              <p className="text-stone-600">Navigate specifications, production communication and order coordination with a dedicated point of contact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product */}
      <section id="product" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">02 / The Product</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Gel, reimagined<br />for your brand.</h2>
          <p className="text-lg text-stone-600 max-w-2xl mb-12">
            Explore semi-cured gel nail strips developed in Korea: a flexible, creative format for at-home manicures, with a final cure under an appropriate lamp.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-stone-100 p-8 rounded-lg">
              <p className="font-serif text-3xl text-stone-300 mb-2">01</p>
              <p className="font-medium">Custom colors and artwork</p>
            </div>
            <div className="bg-stone-100 p-8 rounded-lg">
              <p className="font-serif text-3xl text-stone-300 mb-2">02</p>
              <p className="font-medium">Collection and packaging development</p>
            </div>
            <div className="bg-stone-100 p-8 rounded-lg">
              <p className="font-serif text-3xl text-stone-300 mb-2">03</p>
              <p className="font-medium">Product specifications tailored to your project</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-stone-100 to-rose-50 p-12 rounded-2xl">
            <p className="text-xs tracking-widest text-stone-400 mb-2">COLLECTION CONCEPT · 01</p>
            <h3 className="font-serif text-3xl mb-4">Mineral & Muse</h3>
            <p className="text-stone-600 mb-6">Muted mineral blue, inky indigo, sheer blush and a touch of champagne. An example of how a color story can inform an entire nail collection.</p>
            <div className="flex gap-4 flex-wrap">
              <span className="px-4 py-2 bg-slate-200 rounded-full text-sm">Mineral</span>
              <span className="px-4 py-2 bg-indigo-200 rounded-full text-sm">Indigo</span>
              <span className="px-4 py-2 bg-rose-200 rounded-full text-sm">Blush</span>
              <span className="px-4 py-2 bg-amber-100 rounded-full text-sm">Champagne</span>
            </div>
            <p className="text-xs text-stone-400 mt-6">Illustrative concept, not a finished product or available SKU.</p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">03 / How We Work</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-16">From concept to collection.</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { n: "01", t: "Discover", d: "Tell us about your brand, goals, budget and launch plans." },
              { n: "02", t: "Develop", d: "Define designs, finishes, specifications and packaging." },
              { n: "03", t: "Coordinate", d: "Review project terms and production details with our partners." },
              { n: "04", t: "Deliver", d: "Coordinate the agreed production and delivery milestones." }
            ].map((step) => (
              <div key={step.n}>
                <p className="font-serif text-4xl text-stone-300 mb-2">{step.n}</p>
                <h3 className="font-serif text-xl mb-2">{step.t}</h3>
                <p className="text-stone-600 text-sm">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">04 / Founder-Led by Design</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Built by brand owners.<br /><em>For brand owners.</em></h2>
          <p className="text-lg text-stone-600">
            We understand the questions that come with creating a nail brand because we've been there ourselves. The Gel Source brings practical industry insight, original design and Korean manufacturing relationships together in one collaborative experience.
          </p>
          <p className="mt-6 text-stone-500">We're a U.S.-based sourcing and development partner, not a factory. Your brand stays at the center of every conversation.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">05 / Good to Know</p>
          <h2 className="font-serif text-4xl mb-12">Frequently asked questions.</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-stone-200 pb-4">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full text-left font-medium py-2 flex justify-between items-center"
                >
                  {faq.q}
                  <span className="text-stone-400">{activeFaq === i ? "−" : "+"}</span>
                </button>
                {activeFaq === i && <p className="text-stone-600 mt-2 text-sm">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Concierge */}
      <section id="studio" className="py-20 px-6 bg-stone-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">The Digital Studio / 01</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Meet your <em>Design Concierge.</em></h2>
          <p className="text-lg text-stone-600 mb-2">A guided creative consultation for your next nail collection. Explore your direction, define your needs and see your project take shape.</p>
          <p className="text-xs text-stone-400 mb-10">INTERACTIVE DEMO · NO AI CALLS OR DATA TRANSMISSION</p>
          <DesignConcierge />
        </div>
      </section>

      {/* Studio Assistant */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">The Digital Studio / 02</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Behind the scenes. <em>The Studio Assistant.</em></h2>
          <p className="text-lg text-stone-600 mb-2">A demonstration of how the internal workspace could organize incoming collection briefs and prepare the next steps for your review.</p>
          <p className="text-xs text-stone-400 mb-10">PUBLIC DEMONSTRATION · FICTIONAL DATA ONLY · NOT A SECURE ADMIN AREA</p>
          <StudioAssistant />
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="py-20 px-6 bg-stone-900 text-stone-50">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">06 / Let's Collaborate</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Let's build <em>your collection.</em></h2>
          <p className="text-stone-300 mb-10">Tell us a little about what you're creating. We'll use your goals to shape the next conversation.</p>
          <form className="space-y-6 text-left max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); alert("Preview form — nothing is sent. In production this would route to our team."); }}>
            <div>
              <label className="block text-sm mb-2">Brand / company name</label>
              <input className="w-full bg-stone-800 border border-stone-700 px-4 py-3 rounded" placeholder="Your brand" />
            </div>
            <div>
              <label className="block text-sm mb-2">Business email</label>
              <input type="email" className="w-full bg-stone-800 border border-stone-700 px-4 py-3 rounded" placeholder="you@brand.com" />
            </div>
            <div>
              <label className="block text-sm mb-2">I'm interested in</label>
              <select className="w-full bg-stone-800 border border-stone-700 px-4 py-3 rounded">
                <option>Select a service</option>
                <option>Private label</option>
                <option>Custom design</option>
                <option>Korean sourcing</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2">Estimated order volume</label>
              <select className="w-full bg-stone-800 border border-stone-700 px-4 py-3 rounded">
                <option>Exploring options</option>
                <option>Under 5,000 units</option>
                <option>5,000–10,000 units</option>
                <option>10,000+ units</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2">Project details</label>
              <textarea className="w-full bg-stone-800 border border-stone-700 px-4 py-3 rounded h-32" placeholder="Tell us about your collection vision..." />
            </div>
            <button type="submit" className="w-full bg-stone-50 text-stone-900 py-3 font-medium hover:bg-stone-200 transition">Preview inquiry</button>
            <p className="text-xs text-stone-500 text-center">Preview form — use fictional details. Nothing is sent or stored.</p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-stone-200 text-center text-sm text-stone-500">
        <p className="font-serif text-lg text-stone-900 mb-2">the gel source.</p>
        <p>Your brand. Our expertise. Made in Korea.</p>
        <p className="mt-4 text-xs">DESIGN PREVIEW · NOT A LIVE SALES SITE</p>
      </footer>
    </div>
  );
}
