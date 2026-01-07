import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.resume.getExperience.path, async (_req, res) => {
    const data = await storage.getExperiences();
    res.json(data);
  });

  app.get(api.resume.getEducation.path, async (_req, res) => {
    const data = await storage.getEducations();
    res.json(data);
  });

  app.get(api.resume.getSkills.path, async (_req, res) => {
    const data = await storage.getSkills();
    res.json(data);
  });

  app.get(api.resume.getProjects.path, async (_req, res) => {
    const data = await storage.getProjects();
    res.json(data);
  });

  // Seed data
  if ((await storage.getExperiences()).length === 0) {
    await storage.createExperience({
      company: "Garmin",
      role: "Software Engineer Intern",
      duration: "May 2025 – August 2025",
      location: "Olathe, KS",
      description: JSON.stringify([
        "Implemented a PIN-based UI to start the vehicle’s engine and manage related security features.",
        "Contributed to backend interface development for shared Garmin products.",
        "Resolved a reported bug allowing certain products to dynamically adjust data availability based on supported communication protocols.",
        "Collaborated closely with teammates to ensure clean, reviewed code and solid implementations."
      ])
    });
    await storage.createExperience({
      company: "MangoDev",
      role: "Web Development Intern",
      duration: "May 2023 – August 2023",
      location: "Fayetteville, AR",
      description: JSON.stringify([
        "Built user interfaces using modern JavaScript frameworks, HTML5, and CSS",
        "Developed custom themes in collaboration with developers and clients to meet specific requirements."
      ])
    });
  }

  if ((await storage.getEducations()).length === 0) {
    await storage.createEducation({
      school: "University of Arkansas",
      degree: "B.S. Computer Science & Minor in Mathematics",
      duration: "Aug. 2023 – May 2026",
      location: "Fayetteville, AR",
      gpa: "3.7"
    });
    await storage.createEducation({
      school: "Northwest Arkansas Community College",
      degree: "Bachelor of Science in Computer Science - Transfer",
      duration: "Aug. 2022 – May 2023",
      location: "Bentonville, AR",
      gpa: "4.0"
    });
  }

  if ((await storage.getSkills()).length === 0) {
    await storage.createSkill({
      category: "Languages",
      items: "Java, C++, C, Python, SQL, HTML/CSS, JavaScript, Typescript"
    });
    await storage.createSkill({
      category: "Developer Tools",
      items: "Git, Gerrit, Jira, Azure DevOps, Node, Eclipse, PyCharm, VS Code, WSL, MS Office"
    });
    await storage.createSkill({
      category: "Libraries and Frameworks",
      items: "JSON, Matplotlib, NumPy, React, Java Swing, PostgreSQL, MySQL"
    });
    await storage.createSkill({
      category: "Technical Skills",
      items: "Object-Oriented Programming, Code Review, Full-Stack Programming, Agile Development"
    });
  }

  if ((await storage.getProjects()).length === 0) {
    await storage.createProject({
      title: "Dates and Debates",
      techStack: "TypeScript, PostgreSQL, Node.js, Figma",
      description: "Placed 4th out of 31 teams at the 2025 UARK ACM Hackathon. Built a full-stack web application using TypeScript, Supabase (PostgreSQL), and Figma. Implemented swipe-based matching with chats featuring provocative prompts on mutual matches. Designed features such as authenticated logins, profile management, saved chat history, and a rating leaderboard.",
      link: "#"
    });
    await storage.createProject({
      title: "Linear Algebra Matrix Solver",
      techStack: "Java, Swing",
      description: "Created an application that allows the user to provide a matrix of varying size and perform matrix operations. Implemented methods to process a user-given matrix into row echelon form, reduced row echelon form, transposed matrix, and inverse matrix. Provided additional methods to display matrix attributes such as the determinant and rank of a matrix.",
      link: "#"
    });
    await storage.createProject({
      title: "AI Macro Calculator",
      techStack: "Python, GPT API, React",
      description: "Developed a web app that analyzes user-submitted food images to estimate macronutrients and calories using the GPT API. Integrated user input (e.g., BMI data) to calculate personalized daily macronutrient goals. Visualized nutritional comparisons with Matplotlib graphs contrasting food content vs. user needs.",
      link: "#"
    });
  }

  return httpServer;
}
