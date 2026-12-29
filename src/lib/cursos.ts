import { getCollection } from 'astro:content';

export const NIVELES = ['Inicial', 'Intermedio', 'Avanzado'] as const;

// Lomos de la estantería: colores de la paleta, alternados para que se distingan.
const TONOS = [
  'bg-primario text-superficie',
  'bg-texto text-superficie',
  'bg-superficie text-texto border border-secundario',
  'bg-secundario text-superficie',
];

/** Antepone la carpeta donde está publicado el sitio. */
export const ruta = (destino: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + destino;

export const sesiones = (n: number) => (n === 1 ? '1 sesión' : `${n} sesiones`);

/** Cursos en el orden del catálogo, con su dirección y su color. */
export async function obtenerCursos() {
  const cursos = await getCollection('cursos');
  return cursos
    .sort(
      (a, b) =>
        a.data.orden - b.data.orden || a.data.titulo.localeCompare(b.data.titulo, 'es'),
    )
    .map((curso, i) => ({
      curso,
      href: ruta(`/cursos/${curso.id}/`),
      tono: TONOS[i % TONOS.length],
    }));
}

export type CursoDelCatalogo = Awaited<ReturnType<typeof obtenerCursos>>[number];
