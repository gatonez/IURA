export type PracticeArea = {
  id: string;
  label: string;
  slug: string;
  description: string;
};

export type Publication = {
  id: string;
  title: string;
  excerpt: string;
  area: string;
  areaSlug: string;
  date: string;
  author: string;
  readTime: number;
  featured?: boolean;
  imageColor?: string;
};

export type Member = {
  id: string;
  name: string;
  title: string;
  role: string;
  areas: string[];
  bio: string;
  education: string[];
  memberships: string[];
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "civil",
    label: "Derecho Civil",
    slug: "civil",
    description: "Contratos, responsabilidad civil, derechos reales e indemnizaciones.",
  },
  {
    id: "penal",
    label: "Derecho Penal",
    slug: "penal",
    description: "Defensa penal, delitos económicos y proceso penal acusatorio.",
  },
  {
    id: "laboral",
    label: "Derecho Laboral",
    slug: "laboral",
    description: "Relaciones laborales, despidos, beneficios sociales y negociación colectiva.",
  },
  {
    id: "constitucional",
    label: "Derecho Constitucional",
    slug: "constitucional",
    description: "Acciones de amparo, hábeas corpus y procesos constitucionales.",
  },
  {
    id: "administrativo",
    label: "Derecho Administrativo",
    slug: "administrativo",
    description: "Procedimientos ante entidades públicas, contrataciones del Estado.",
  },
  {
    id: "tributario",
    label: "Derecho Tributario",
    slug: "tributario",
    description: "Planeamiento tributario, reclamaciones ante SUNAT y fiscalizaciones.",
  },
  {
    id: "comercial",
    label: "Derecho Comercial",
    slug: "comercial",
    description: "Constitución de empresas, fusiones, adquisiciones y contratos mercantiles.",
  },
  {
    id: "familia",
    label: "Derecho de Familia",
    slug: "familia",
    description: "Divorcios, alimentos, tenencia de hijos y patrimonio familiar.",
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "1",
    title: "La responsabilidad civil notarial frente al daño documental: alcances y límites",
    excerpt: "Análisis de la doctrina y jurisprudencia reciente sobre la extensión de la responsabilidad civil del notario en el ejercicio de su función fedataria, con especial atención a los supuestos de daño documental.",
    area: "Derecho Civil",
    areaSlug: "civil",
    date: "20 mar 2026",
    author: "Dr. Benigno",
    readTime: 8,
    featured: true,
    imageColor: "#1a1208",
  },
  {
    id: "2",
    title: "Cláusulas de estabilidad jurídica en contratos de inversión con el Estado peruano",
    excerpt: "Revisión crítica del régimen de convenios de estabilidad jurídica en el Perú, sus garantías frente a modificaciones legislativas y la práctica arbitral reciente en la materia.",
    area: "Derecho Comercial",
    areaSlug: "comercial",
    date: "14 mar 2026",
    author: "Dr. Fukujala",
    readTime: 10,
    featured: true,
    imageColor: "#0a1220",
  },
  {
    id: "3",
    title: "El principio de ne bis in idem administrativo-penal en el ordenamiento peruano",
    excerpt: "Estudio del doble juzgamiento en el contexto de la potestad sancionadora administrativa y la persecución penal, a la luz de los pronunciamientos del Tribunal Constitucional.",
    area: "Derecho Penal",
    areaSlug: "penal",
    date: "7 mar 2026",
    author: "Dr. Benigno",
    readTime: 9,
    featured: true,
    imageColor: "#120a08",
  },
  {
    id: "4",
    title: "Desnaturalización de contratos de locación de servicios en el sector público",
    excerpt: "Análisis de los criterios jurisprudenciales del Tribunal del Servicio Civil para determinar la existencia de relación laboral encubierta mediante contratos civiles en entidades estatales.",
    area: "Derecho Laboral",
    areaSlug: "laboral",
    date: "28 feb 2026",
    author: "Dr. Fukujala",
    readTime: 7,
    imageColor: "#12100a",
  },
  {
    id: "5",
    title: "Planeamiento tributario y norma XVI del Título Preliminar del Código Tributario",
    excerpt: "Implicancias prácticas de la aplicación de la cláusula antielusiva general por parte de SUNAT y los límites constitucionales a su uso en fiscalizaciones empresariales.",
    area: "Derecho Tributario",
    areaSlug: "tributario",
    date: "20 feb 2026",
    author: "Dr. Benigno",
    readTime: 11,
    imageColor: "#120a0a",
  },
  {
    id: "6",
    title: "Contrataciones del Estado: nulidad de oficio y sus efectos sobre terceros de buena fe",
    excerpt: "Examen de los supuestos de nulidad de oficio de contratos públicos previstos en la Ley 30225 y el impacto sobre los contratistas que actuaron de buena fe en el procedimiento de selección.",
    area: "Derecho Administrativo",
    areaSlug: "administrativo",
    date: "10 feb 2026",
    author: "Dr. Fukujala",
    readTime: 8,
    imageColor: "#0a120a",
  },
];

export const MEMBERS: Member[] = [
  {
    id: "benigno",
    name: "Dr. Benigno",
    title: "Socio Fundador",
    role: "Socio Principal — Litigación y Arbitraje",
    areas: ["Derecho Civil", "Derecho Penal", "Derecho Tributario"],
    bio: "Abogado con más de veinte años de experiencia en litigación civil, arbitraje y asesoría corporativa. Ha representado a clientes en los principales órganos jurisdiccionales del país, incluyendo la Corte Suprema de Justicia y el Tribunal Constitucional. Su práctica se enfoca en la resolución de controversias complejas y en la defensa de intereses empresariales e individuales ante la jurisdicción ordinaria y arbitral.",
    education: [
      "Doctor en Derecho — Universidad Nacional Mayor de San Marcos",
      "Magíster en Derecho Civil y Comercial — PUCP",
      "Diplomado en Arbitraje Internacional — Universidad de Lima",
    ],
    memberships: [
      "Colegio de Abogados de Lima",
      "Instituto Peruano de Arbitraje",
      "Asociación Peruana de Derecho Constitucional",
    ],
  },
  {
    id: "fukujala",
    name: "Dr. Fukujala",
    title: "Socio Fundador",
    role: "Socio Principal — Derecho Corporativo e Inversiones",
    areas: ["Derecho Comercial", "Derecho Laboral", "Derecho Administrativo"],
    bio: "Especialista en derecho corporativo, contratos de inversión y relaciones con el Estado. Cuenta con amplia experiencia en la estructuración de operaciones empresariales, fusiones y adquisiciones, contrataciones públicas y cumplimiento normativo. Ha asesorado a empresas nacionales e internacionales en sus operaciones en el Perú, con especial énfasis en sectores regulados como energía, telecomunicaciones e infraestructura.",
    education: [
      "Doctor en Derecho Empresarial — Universidad de Lima",
      "Magíster en Derecho Corporativo — Universidad del Pacífico",
      "LL.M. in Business Law — Universidad Complutense de Madrid",
    ],
    memberships: [
      "Colegio de Abogados de Lima",
      "Comité de Derecho Corporativo — CONFIEP",
      "Sociedad Peruana de Derecho Internacional",
    ],
  },
];

export const NORMAS_RECIENTES = [
  { numero: "D.S. 042-2026-PCM", titulo: "Reglamento del procedimiento administrativo electrónico",  fecha: "24 mar 2026" },
  { numero: "Ley 32015",          titulo: "Modifica Código Procesal Civil — medidas cautelares",       fecha: "22 mar 2026" },
  { numero: "R.M. 089-2026-JUS",  titulo: "Protocolo de atención a víctimas — centros ALEGRA",        fecha: "20 mar 2026" },
  { numero: "D.L. 1608",          titulo: "Medidas para agilizar resolución de conflictos laborales",  fecha: "18 mar 2026" },
  { numero: "R.S. 015-2026-EF",   titulo: "Establece tasas arancelarias para importación de insumos", fecha: "15 mar 2026" },
];

export const JURISPRUDENCIA = [
  { tribunal: "TC",  exp: "00891-2025-PA/TC",              tema: "Libertad de expresión vs. derecho al honor",                  fecha: "20 mar 2026" },
  { tribunal: "CS",  exp: "CAS. 1204-2025-Lima",           tema: "Prescripción adquisitiva de dominio — posesión precaria",     fecha: "18 mar 2026" },
  { tribunal: "CS",  exp: "CAS. LAB. 3301-2025-La Libertad", tema: "Desnaturalización de contrato modal",                      fecha: "15 mar 2026" },
  { tribunal: "TC",  exp: "00734-2025-PHC/TC",             tema: "Plazo razonable en proceso penal complejo",                   fecha: "12 mar 2026" },
];
