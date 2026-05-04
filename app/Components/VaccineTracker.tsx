'use client';

import { useState } from 'react';

interface Vaccine {
  id: string;
  name: string;
  dueDate: string;
  completed: boolean;
  recommended: boolean;
}

export default function VaccineTracker() {
  const [vaccines, setVaccines] = useState<Vaccine[]>([
    { id: '1', name: 'COVID-19 Booster', dueDate: '2024-04-15', completed: false, recommended: true },
    { id: '2', name: 'Flu Shot', dueDate: '2024-10-01', completed: false, recommended: true },
    { id: '3', name: 'MMR Vaccine', dueDate: '2024-05-20', completed: true, recommended: true },
    { id: '4', name: 'Hepatitis B', dueDate: '2024-06-10', completed: false, recommended: false },
  ]);

  const toggleVaccine = (id: string) => {
    setVaccines(vaccines.map(vaccine => 
      vaccine.id === id ? { ...vaccine, completed: !vaccine.completed } : vaccine
    ));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        <span className="mr-2">💉</span> Vaccine Tracker
      </h2>
      <div className="space-y-3">
        {vaccines.map(vaccine => (
          <div key={vaccine.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={vaccine.completed}
                onChange={() => toggleVaccine(vaccine.id)}
                className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
              />
              <div>
                <p className={`font-medium ${vaccine.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                  {vaccine.name}
                  {vaccine.recommended && <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">WHO Recommended</span>}
                </p>
                <p className="text-xs text-gray-500">Due: {vaccine.dueDate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
        Add Reminder
      </button>
    </div>
  );
}