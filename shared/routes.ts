import { z } from 'zod';
import { 
  insertExperienceSchema, 
  insertEducationSchema, 
  insertSkillSchema, 
  insertProjectSchema,
  experiences,
  educations,
  skills,
  projects
} from './schema';

export const api = {
  resume: {
    getExperience: {
      method: 'GET' as const,
      path: '/api/experience',
      responses: {
        200: z.array(z.custom<typeof experiences.$inferSelect>()),
      },
    },
    getEducation: {
      method: 'GET' as const,
      path: '/api/education',
      responses: {
        200: z.array(z.custom<typeof educations.$inferSelect>()),
      },
    },
    getSkills: {
      method: 'GET' as const,
      path: '/api/skills',
      responses: {
        200: z.array(z.custom<typeof skills.$inferSelect>()),
      },
    },
    getProjects: {
      method: 'GET' as const,
      path: '/api/projects',
      responses: {
        200: z.array(z.custom<typeof projects.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
