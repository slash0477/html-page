'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createProject(formData: any) {
  const name = formData.get('name');
  const productionType = formData.get('productionType');
  const locationUrl = formData.get('locationUrl');
  const soilDataSource = formData.get('soilDataSource');
  const soilData = formData.get('soilData') ? JSON.parse(formData.get('soilData')) : {};

  // Mock manager for now (first user or default)
  let manager = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
  if (!manager) {
    manager = await prisma.user.create({
      data: {
        email: 'admin@example.com',
        password: 'password123',
        name: 'Admin',
        role: 'ADMIN'
      }
    });
  }

  const project = await prisma.project.create({
    data: {
      name,
      productionType,
      locationUrl,
      soilDataSource,
      soilData,
      managerId: manager.id,
      status: 'PLANNING'
    }
  });

  revalidatePath('/[locale]/dashboard', 'layout');
  return project.id;
}
