'use client';

import React, { useState } from 'react';

interface Outbreak {
  id: string;
  disease: string;
  location: string;
  severity: 'High' | 'Medium' | 'Low';
  date: string;
}

export default function OutbreakAlert() {
  const [outbreaks] = useState<Outbreak[]>([
    {
      id: '1',
      disease: 'COVID-19 Variant',
      location: 'Multiple Countries',
      severity: 'Medium',
      date: '2024-03-15'
    },
    {
      id: '2',
      disease: 'Measles',
      location: 'Central Africa',
      severity: 'High',
      date: '2024-03-14'
    }
  ]);

  const getSeverityColor = (severity: string): string => {
    switch(severity) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        <span className="mr-2">🚨</span> WHO Disease Outbreak News
      </h2>
      <div className="space-y-4">
        {outbreaks.map((outbreak: Outbreak) => (
          <div key={outbreak.id} className="border-l-4 border-red-500 pl-4 py-2">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-800">{outbreak.disease}</h3>
                <p className="text-sm text-gray-600">{outbreak.location}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(outbreak.severity)}`}>
                {outbreak.severity} Risk
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Updated: {outbreak.date}</p>
          </div>
        ))}
      </div>
      <button className="mt-4 text-purple-600 font-semibold hover:text-purple-800 text-sm">
        View All Alerts →
      </button>
    </div>
  );
}