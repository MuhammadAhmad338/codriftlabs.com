"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSubmitted(true); }

  if (submitted) {
    return (
      <div className="p-8 border border-gray-200 bg-white" role="status">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded-full">✓</span>
          <h3 className="text-xl font-semibold">Message received.</h3>
        </div>
        <p className="text-gray-600">Thanks for reaching out. We'll be in touch within one business day.</p>
        <button className="mt-6 text-sm font-medium hover:underline" type="button" onClick={() => setSubmitted(false)}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Name</label>
          <input 
            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
            name="name" 
            type="text" 
            placeholder="Your name" 
            autoComplete="name" 
            required 
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Work email</label>
          <input 
            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
            name="email" 
            type="email" 
            placeholder="you@company.com" 
            autoComplete="email" 
            required 
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">What can we help you build?</label>
        <select 
          className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 bg-white"
          name="projectType" 
          defaultValue=""
        >
          <option value="" disabled>Select a service</option>
          <option>Web or SaaS product</option>
          <option>Mobile application</option>
          <option>AI integration or agent</option>
          <option>Business automation</option>
          <option>Cloud or API integration</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Tell us a little about the project</label>
        <textarea 
          className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 resize-y"
          name="message" 
          placeholder="What are you looking to create, and why now?" 
          rows={4} 
          required 
        />
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <span className="text-sm text-gray-500">By submitting, you agree to our privacy policy.</span>
        <button 
          className="px-8 py-3 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors"
          type="submit"
        >
          Send inquiry <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}
