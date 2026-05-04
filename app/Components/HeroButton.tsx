"use client";

export default function HeroButton() {
  return (
    <button 
      onClick={() => alert('Hello from Next.js!')}
      className="bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-800 transition"
    >
      Click Me!
    </button>
  );
}