import { Route, Routes } from 'react-router-dom';
import { catalogSections } from '@/data/catalogSections';
import { SiteLayout } from '@/layouts/SiteLayout';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ResourcesPage } from '@/pages/ResourcesPage';

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="orientaciones" element={<ResourcesPage />} />
        {catalogSections.map((section) => (
          <Route
            key={section.key}
            path={section.to}
            element={<ResourcesPage key={section.key} section={section} />}
          />
        ))}
        <Route path="contacto" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
