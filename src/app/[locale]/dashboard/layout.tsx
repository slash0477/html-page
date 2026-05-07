import { useTranslations } from 'next-intl';
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { getTranslations } from 'next-intl/server';

export default async function DashboardLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('Index');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold text-green-700">CropYield Algérie</h1>
          <nav className="flex gap-4">
            <Link href={`/${locale}/dashboard`} className="text-gray-600 hover:text-green-600">{t('dashboard')}</Link>
            <Link href={`/${locale}/dashboard/projects`} className="text-gray-600 hover:text-green-600">{t('projects')}</Link>
          </nav>
        </div>
        <LanguageSwitcher />
      </header>
      <main className="p-6 flex-1">
        {children}
      </main>
    </div>
  );
}
