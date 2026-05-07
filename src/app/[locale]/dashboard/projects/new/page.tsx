'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { createProject } from '@/lib/actions';
import { useRouter, useParams } from 'next/navigation';

export default function NewProjectPage() {
  const t = useTranslations('Project');
  const tc = useTranslations('Common');
  const router = useRouter();
  const params = useParams();
  const locale = params.locale;

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mapUrl, setMapUrl] = useState('');
  const [soilSource, setSoilSource] = useState('soilgrids');
  const [soilData, setSoilData] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [projectName, setProjectName] = useState('');
  const [prodType, setProdType] = useState('CROP');

  const handleFetchSoil = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/soil-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: mapUrl, source: soilSource }),
      });
      const result = await res.json();
      if (result.data) {
        setSoilData(result.data);
        setRecommendations(result.recommendations || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('name', projectName);
      formData.append('productionType', prodType);
      formData.append('locationUrl', mapUrl);
      formData.append('soilDataSource', soilSource);
      formData.append('soilData', JSON.stringify(soilData));

      const projectId = await createProject(formData);
      router.push(`/${locale}/investor/projects/${projectId}`);
    } catch (e) {
      console.error(e);
      alert('Error saving project');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-sm">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">{t('new')}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('name')}</label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-2 border"
              placeholder="Ex: Serre Tomates Biskra"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">{t('type')}</label>
            <select
              value={prodType}
              onChange={(e) => setProdType(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-2 border"
            >
              <option value="CROP">{t('crop')}</option>
              <option value="SHEEP">{t('sheep')}</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">{t('location')}</label>
            <input
              type="text"
              value={mapUrl}
              onChange={(e) => setMapUrl(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-2 border"
              placeholder="https://www.google.com/maps/place/..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">{t('soilSource')}</label>
            <div className="mt-2 flex gap-4">
              <label className="inline-flex items-center">
                <input type="radio" className="text-green-600" checked={soilSource === 'soilgrids'} onChange={() => setSoilSource('soilgrids')} />
                <span className="mx-2 text-sm">SoilGrids</span>
              </label>
              <label className="inline-flex items-center">
                <input type="radio" className="text-green-600" checked={soilSource === 'isdasoil'} onChange={() => setSoilSource('isdasoil')} />
                <span className="mx-2 text-sm">iSDAsoil (Africa)</span>
              </label>
            </div>
            <button
              onClick={handleFetchSoil}
              disabled={!mapUrl || loading}
              className="mt-4 w-full bg-green-50 text-green-700 py-2 rounded-md font-medium hover:bg-green-100 disabled:opacity-50 border border-green-200"
            >
              {loading ? t('analyzing') : t('analyze')}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-800 mb-4 border-b pb-2">{t('summary')}</h3>
            {soilData ? (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-2 rounded shadow-sm">
                  <p className="text-gray-500 text-xs">{t('ph')}</p>
                  <p className="font-bold text-lg">{soilData.ph?.toFixed(1) || 'N/A'}</p>
                </div>
                <div className="bg-white p-2 rounded shadow-sm">
                  <p className="text-gray-500 text-xs">{t('nitrogen')}</p>
                  <p className="font-bold text-lg">{soilData.nitrogen || 'N/A'}</p>
                </div>
                <div className="bg-white p-2 rounded shadow-sm">
                  <p className="text-gray-500 text-xs">{t('clay')}</p>
                  <p className="font-bold text-lg">{soilData.clay ? `${soilData.clay}%` : 'N/A'}</p>
                </div>
                <div className="bg-white p-2 rounded shadow-sm">
                  <p className="text-gray-500 text-xs">{t('sand')}</p>
                  <p className="font-bold text-lg">{soilData.sand ? `${soilData.sand}%` : 'N/A'}</p>
                </div>
              </div>
            ) : (
              <div className="h-32 flex items-center justify-center text-gray-400 italic text-center p-4">
                {t('waiting')}
              </div>
            )}
          </div>

          {recommendations.length > 0 && (
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-4 border-b border-blue-100 pb-2">Recommandations</h3>
              <ul className="space-y-3">
                {recommendations.map((rec, i) => (
                  <li key={i} className="text-sm">
                    <span className={`font-bold ${rec.suitability === 'High' ? 'text-green-600' : 'text-yellow-600'}`}>
                      [{rec.suitability}]
                    </span> <strong>{rec.crop}</strong>: {rec.reason}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-end gap-4 border-t pt-6">
        <button className="px-6 py-2 text-gray-600 hover:text-gray-800">{tc('cancel')}</button>
        <button
          onClick={handleSave}
          disabled={saving || !projectName}
          className="bg-green-600 text-white px-8 py-2 rounded-lg font-bold hover:bg-green-700 disabled:opacity-50"
        >
          {saving ? tc('loading') : tc('save')}
        </button>
      </div>
    </div>
  );
}
