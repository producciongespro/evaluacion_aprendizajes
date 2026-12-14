import { catalogSections } from './catalogSections';

export const navigationItems = [
  { label: 'Inicio', to: '/' },
  ...catalogSections,
  { label: 'Contacto', to: '/contacto' },
];

export const externalNavigationItems = [
  {
    label: 'Califícame',
    imageAlt: 'Califica este recurso',
    url: 'https://recursos.mep.go.cr/0_calificame/app/index.html?id_app=27',
  },
];

export const routeTitles = {
  '/': 'Evaluación de los Aprendizajes | MEP',
  '/orientaciones': 'Documentos y orientaciones | MEP',
  ...Object.fromEntries(
    catalogSections.map(({ to, label }) => [to, `${label} | MEP`]),
  ),
  '/contacto': 'Contacto | Evaluación de los Aprendizajes',
  notFound: 'Página no encontrada | MEP',
};

export const institutionalLinks = [
  { label: 'Ministerio de Educación Pública', url: 'https://www.mep.go.cr/' },
  {
    label: 'Dirección de Desarrollo Curricular',
    url: 'https://ddc.mep.go.cr/',
  },
];
