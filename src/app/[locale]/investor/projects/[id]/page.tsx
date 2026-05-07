'use client';

import { CheckCircle2, Circle, Clock } from 'lucide-react';
import FinancialCalculator from '@/components/FinancialCalculator';

export default function ProjectProgressPage() {
  const milestones = [
    { title: 'Acquisition & Préparation', status: 'COMPLETED', date: '2023-10-01' },
    { title: 'Mise en place infrastructure', status: 'COMPLETED', date: '2023-11-15' },
    { title: 'Plantation / Lancement', status: 'IN_PROGRESS', date: '2024-01-20' },
    { title: 'Suivi de croissance', status: 'PENDING', date: '---' },
    { title: 'Récolte / Vente', status: 'PENDING', date: '---' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestion du Projet</h1>
        <p className="text-gray-500">Suivi en temps réel et simulateur financier</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
            <h2 className="text-xl font-semibold mb-6">Progression du Projet</h2>
            <div className="relative">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-4 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    {m.status === 'COMPLETED' ? (
                      <CheckCircle2 className="text-green-500 w-6 h-6" />
                    ) : m.status === 'IN_PROGRESS' ? (
                      <Clock className="text-blue-500 w-6 h-6 animate-pulse" />
                    ) : (
                      <Circle className="text-gray-300 w-6 h-6" />
                    )}
                    {i !== milestones.length - 1 && (
                      <div className={`w-0.5 h-full my-1 ${m.status === 'COMPLETED' ? 'bg-green-500' : 'bg-gray-200'}`} />
                    )}
                  </div>
                  <div>
                    <p className={`font-medium ${m.status === 'PENDING' ? 'text-gray-400' : 'text-gray-900'}`}>{m.title}</p>
                    <p className="text-sm text-gray-500">{m.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <FinancialCalculator />
        </div>

        <div className="space-y-6">
          <div className="bg-green-600 text-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-medium opacity-90">Projection Profit Net</h3>
            <p className="text-3xl font-bold mt-2">1,250,000 DZD</p>
            <div className="mt-4 pt-4 border-t border-green-500 text-sm">
              <p>Basé sur une performance de 92%</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4">Détails de Localisation</h3>
            <div className="h-48 bg-gray-100 rounded-md mb-4 flex items-center justify-center text-gray-400 italic text-sm">
              Carte de la Land (Aperçu)
            </div>
            <button className="w-full text-blue-600 border border-blue-600 py-2 rounded-md text-sm hover:bg-blue-50">
              Voir sur Google Maps
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
