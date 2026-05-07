import prisma from '@/lib/prisma';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('Index');
  const tp = await getTranslations('Project');

  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('projects')}</h1>
        <Link
          href={`/${locale}/dashboard/projects/new`}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          {tp('new')}
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/${locale}/investor/projects/${project.id}`}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-green-500 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-semibold text-gray-800">{project.name}</h2>
              <span className="text-xs font-bold uppercase px-2 py-1 bg-blue-100 text-blue-700 rounded">
                {project.status}
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              {project.productionType === 'CROP' ? tp('crop') : tp('sheep')}
            </p>
            <div className="flex items-center text-sm text-gray-400">
              <span className="mr-2">📍</span>
              <span className="truncate">{project.locationUrl || 'Algérie'}</span>
            </div>
          </Link>
        ))}
        {projects.length === 0 && (
          <div className="col-span-full py-12 text-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
            <p className="text-gray-500">Aucun projet trouvé. Commencez par en créer un !</p>
          </div>
        )}
      </div>
    </div>
  );
}
