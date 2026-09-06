export const experiences = [
  {
    id: 1,
    company: "Walmart",
    role: "Software Engineer Intern",
    duration: "May 2026 – August 2026",
    location: "Bentonville, AR",
    description:
      "At Walmart I worked across backend and frontend services to improve reliability and security. I enhanced six production services (Spring Boot APIs, Next.js/Fastify, Dialogflow IVR) to help secure voice routing for 4,700+ stores (~5M daily calls). I repaired 348 legacy unit tests across Node.js and TypeScript, raising test coverage from ~40% to over 90% and restoring confidence in CI pipelines. I eliminated 184 third-party vulnerabilities and resolved blocked outbound integrations by configuring strict SSL/TLS trust chains. I also authored local and cloud-based testing scripts—including simulated conversation replays and API smoke tests—and documentation used by developer and SRE teams to validate deployments and speed up safe rollouts. These improvements collectively boosted system reliability and reduced deployment friction for cross-team releases."
  },
  {
    id: 2,
    company: "Garmin",
    role: "Software Engineer Intern",
    duration: "May 2025 – August 2025",
    location: "Olathe, KS",
    description:
      "During my internship as a software engineer at Garmin, I worked on front-end and back-end development for a sizable codebase that supported several products. One of my responsibilities was to implement a secure PIN-based user interface to manage vehicle engine startup and associated security features. My sole obligation was to integrate a PIN-based system for an unreleased product, guaranteeing safe access and a seamless user experience. I was also tasked with  fixing a reported defect that allowed some devices to dynamically adjust data availability based on supported communication protocols, and worked on backend interfaces used by several Garmin products. In order to ensure clean, dependable, and maintainable implementations, I also worked closely with teammates through code reviews and iterative development."
  },
  {
    id: 3,
    company: "MangoDev",
    role: "Web Development Intern",
    duration: "May 2023 – August 2023",
    location: "Fayetteville, AR",
    description:
      "During my internship at MangoDev, I worked on creating user-friendly and responsive web interfaces using HTML5, CSS, and modern JavaScript frameworks like React. Throughout the development process, I worked closely with developers and clients to convert design objectives into useful front-end implementations while maintaining consistency, usability, and compliance with project specifications."
  }
];

export const education = [
  {
    id: 1,
    school: "University of Arkansas",
    degree: "B.S. Computer Science & Minor in Mathematics",
    duration: "Aug. 2023 – Dec. 2026",
    location: "Fayetteville, AR",
    gpa: "3.7"
  },
  {
    id: 2,
    school: "Northwest Arkansas Community College",
    degree: "Transfer Coursework",
    duration: "Aug. 2022 – May 2023",
    location: "Bentonville, AR",
    gpa: "4.0"
  }
];

export const skills = [
  {
    id: 1,
    category: "Languages",
    items: "Java, C++, C, Python, SQL, HTML/CSS, JavaScript, Typescript"
  },
  {
    id: 2,
    category: "Developer Tools",
    items: "Git, Gerrit, Jira, Azure DevOps, Node, Eclipse, PyCharm, VS Code, WSL, MS Office, Snyk, Docker, Kubernetes, Looper, Concord"
  },
  {
    id: 3,
    category: "Libraries and Frameworks",
    items: "JSON, Matplotlib, NumPy, React, Java Swing, PostgreSQL, MySQL, Dialogflow"
  }
];

export const projects = [
  {
    id: 1,
    title: "Dates and Debates",
    techStack: "TypeScript, PostgreSQL, Node.js, Figma",
    description: "Placed 4th out of 31 teams at the 2025 UARK ACM Hackathon. Built a full-stack web application using TypeScript, Supabase (PostgreSQL), and Figma. Implemented swipe-based matching with chats featuring provocative prompts on mutual matches. Designed features such as authenticated logins, profile management, saved chat history, and a rating leaderboard.",
    link: "#"
  },
  {
    id: 2,
    title: "Linear Algebra Matrix Solver",
    techStack: "Java, Swing",
    description: "Created an application that allows the user to provide a matrix of varying size and perform matrix operations. Implemented methods to process a user-given matrix into row echelon form, reduced row echelon form, transposed matrix, and inverse matrix. Provided additional methods to display matrix attributes such as the determinant and rank of a matrix.",
    link: "#"
  },
  {
    id: 3,
    title: "AI Macro Calculator",
    techStack: "Python, GPT API, React",
    description: "Developed a web app that analyzes user-submitted food images to estimate macronutrients and calories using the GPT API. Integrated user input (e.g., BMI data) to calculate personalized daily macronutrient goals. Visualized nutritional comparisons with Matplotlib graphs contrasting food content vs. user needs.",
    link: "#"
  }
];
