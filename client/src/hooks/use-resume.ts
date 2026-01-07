import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useExperience() {
  return useQuery({
    queryKey: [api.resume.getExperience.path],
    queryFn: async () => {
      const res = await fetch(api.resume.getExperience.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch experience");
      return api.resume.getExperience.responses[200].parse(await res.json());
    },
  });
}

export function useEducation() {
  return useQuery({
    queryKey: [api.resume.getEducation.path],
    queryFn: async () => {
      const res = await fetch(api.resume.getEducation.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch education");
      return api.resume.getEducation.responses[200].parse(await res.json());
    },
  });
}

export function useSkills() {
  return useQuery({
    queryKey: [api.resume.getSkills.path],
    queryFn: async () => {
      const res = await fetch(api.resume.getSkills.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch skills");
      return api.resume.getSkills.responses[200].parse(await res.json());
    },
  });
}

export function useProjects() {
  return useQuery({
    queryKey: [api.resume.getProjects.path],
    queryFn: async () => {
      const res = await fetch(api.resume.getProjects.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch projects");
      return api.resume.getProjects.responses[200].parse(await res.json());
    },
  });
}
