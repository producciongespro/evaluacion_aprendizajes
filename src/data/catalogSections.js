export const catalogSections = [
  {
    key: 'documents',
    label: 'Documentos oficiales',
    to: '/official-documents',
    description:
      'Compendio de documentos técnicos elaborados por el Departamento de Evaluación de los Aprendizajes, que orientan los procesos de evaluación en los distintos niveles y modalidades del sistema educativo.',
  },
  {
    key: 'circulars',
    label: 'Circulares',
    to: '/circulars',
    description:
      'Circulares, directrices y comunicaciones oficiales relacionadas con la gestión, aplicación y regulación de los procesos de evaluación de los aprendizajes.',
    emptyMessage: 'Todavía no hay circulares publicadas en este apartado.',
  },
  {
    key: 'resources',
    label: 'Recursos',
    to: '/resources',
    description:
      'Materiales de apoyo para la comunidad educativa, como infografías, presentaciones, videos, aplicativos y guías prácticas que facilitan la comprensión e implementación de los procesos de evaluación de los aprendizajes.',
  },
  {
    key: 'regulations',
    label: 'Reglamentos',
    to: '/regulations',
    description:
      'Normativa vigente que regula la evaluación de los aprendizajes, la conducta y otros aspectos asociados. Incluye reglamentos, decretos y disposiciones oficiales que orientan la toma de decisiones en los centros educativos.',
  },
];

const sectionByCategory = {
  evaluacion: 'documents',
  instrumentos: 'documents',
  orientaciones: 'documents',
  institucional: 'resources',
  normativa: 'regulations',
};

export function belongsToSection(resource, section) {
  return sectionByCategory[resource.category] === section;
}
