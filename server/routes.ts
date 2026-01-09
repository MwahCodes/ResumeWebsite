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
      description:
        "During my internship as a software engineer at Garmin, I worked on front-end and back-end development for a sizable codebase that supported several products. One of my responsibilities was to implement a secure PIN-based user interface to manage vehicle engine startup and associated security features. My sole obligation was to integrate a PIN-based system for an unreleased product, guaranteeing safe access and a seamless user experience. I was also tasked with  fixing a reported defect that allowed some devices to dynamically adjust data availability based on supported communication protocols, and worked on backend interfaces used by several Garmin products. In order to ensure clean, dependable, and maintainable implementations, I also worked closely with teammates through code reviews and iterative development."
      
    });
    await storage.createExperience({
      company: "MangoDev",
      role: "Web Development Intern",
      duration: "May 2023 – August 2023",
      location: "Fayetteville, AR",
      description:
        "During my internship at MangoDev, I worked on creating user-friendly and responsive web interfaces using HTML5, CSS, and modern JavaScript frameworks like React. Throughout the development process, I worked closely with developers and clients to convert design objectives into useful front-end implementations while maintaining consistency, usability, and compliance with project specifications."
    });
  }

  if ((await storage.getEducations()).length === 0) {
    await storage.createEducation({
      school: "University of Arkansas",
      degree: "B.S. Computer Science & Minor in Mathematics",
      duration: "Aug. 2023 – Dec. 2026",
      location: "Fayetteville, AR",
      gpa: "3.7"
    });
    await storage.createEducation({
      school: "Northwest Arkansas Community College",
      degree: "Transfer Coursework",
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
