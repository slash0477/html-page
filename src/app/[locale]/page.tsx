import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations('Index');

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 items-center sm:items-start">
        <h1 className="text-4xl font-bold">{t('title')}</h1>
        <p className="text-xl text-gray-600">{t('description')}</p>
        <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
          {t('getStarted')}
        </button>
      </main>
    </div>
  );
}
