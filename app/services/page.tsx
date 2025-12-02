import { Metadata } from 'next';
import { 
  ServicesHero, 
  ServicesGrid, 
  ProcessSection, 
  MaterialsShowcase, 
  TestimonialsSection 
} from '@/components/services';

export const metadata: Metadata = {
  title: 'Our Services - Premium ACP Cladding & Facade Solutions',
  description: 'Comprehensive facade services including ACP cladding, design consultation, installation, and maintenance. Transform your building with our expert solutions.',
  keywords: 'ACP cladding, facade design, building exterior, aluminum composite panels, installation services',
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <ServicesHero />
      <ServicesGrid />
      <MaterialsShowcase />
      <ProcessSection />
      <TestimonialsSection />
    </main>
  );
}