import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const HOSTS_DRIVE = ['drive.google.com', 'docs.google.com'];

function esEnlaceDeDrive(valor: string) {
  if (!URL.canParse(valor)) return false;
  const url = new URL(valor);
  return url.protocol === 'https:' && HOSTS_DRIVE.includes(url.hostname);
}

const cursos = defineCollection({
  // Los archivos que empiezan por "_" (como la plantilla) no se publican.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/cursos' }),
  schema: z.object({
    titulo: z.string().min(1),
    resumen: z.string().min(1).max(180, 'El resumen debe tener 180 caracteres como máximo.'),
    nivel: z.enum(['Inicial', 'Intermedio', 'Avanzado']),
    area: z.string().min(1),
    sesiones: z.number().int().positive(),
    orden: z.number().default(999),
    /** Vacío = "material pendiente". */
    drive: z
      .string()
      .trim()
      .nullish()
      .transform((valor) => valor || undefined)
      .refine((valor) => !valor || esEnlaceDeDrive(valor), {
        message:
          'El enlace debe empezar por https://drive.google.com/ o https://docs.google.com/. Déjalo vacío si aún no existe.',
      }),
    temario: z.array(z.string()).min(1),
    requisitos: z.array(z.string()).default([]),
    /** Enlaces de consulta. Los que comparten "grupo" salen juntos bajo ese título. */
    apoyo: z
      .array(z.object({ titulo: z.string().min(1), url: z.url({ protocol: /^https$/ }), grupo: z.string().min(1) }))
      .default([]),
  }),
});

export const collections = { cursos };
