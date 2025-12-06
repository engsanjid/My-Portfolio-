export const config = {
    developer: {
    name: "Sanjid",
    fullName: "Md Sanjid Islam",
    title: "Full Stack Developer",
    description: `Full-stack builder creating digital experiences that respect humans and scale with clarity. 
    Accessibility is my north star.`,
},

    social: {
        github: "engsanjid",
        email: "mdsanjidi36@gmail.com",
        location: "Bangladesh"
    },

about: {
  title: "About Me",
  description: `Full-stack builder creating digital experiences that respect humans and scale with clarity.
  Accessibility is my north star.I specialize in building modern web applications using React,
  Next.js, Node.js, Express, and cutting-edge technologies.`
},



    experiences: [
        {
            position: "Frontend Developer",
            company: "SelectSkillSet",
            period: "2024 - Present",
            location: "Remote",
            description:
                "Developing modern, responsive frontend applications with focus on user experience and performance.",
            responsibilities: [
                "Building responsive UI using React & Next.js",
                "Implementing designs with TailwindCSS",
                "Optimizing performance",
                "Collaboration with designers & backend devs"
            ],
            technologies: [
                "React",
                "Next.js",
                "TailwindCSS",
                "JavaScript",
                "Framer Motion",
                "TypeScript"
            ]
        },
        {
            position: "Full Stack Developer",
            company: "Tekisky",
            period: "2023 - 2024",
            location: "Remote",
            description: "Developed and maintained full-stack web applications.",
            responsibilities: [
                "React + Node.js full stack apps",
                "REST APIs with Express",
                "Responsive UI development",
                "Database design (MongoDB)"
            ],
            technologies: [
                "React",
                "Node.js",
                "MongoDB",
                "Express",
                "JavaScript",
                "MERN Stack"
            ]
        }
    ],
    education: [
  {
    degree: "Bachelor of Science in Computer Science & Engineering (CSE)",
    institution: "Dhaka International University",
    period: "2024 - Present",
    location: "Dhaka, Bangladesh",
    description:
      "Currently pursuing CSE with a strong focus on software development, algorithms, and modern web technologies."
  },
  {
    degree: "Higher Secondary Certificate (HSC) – Science",
    institution: "M.R Government College, Panchagarh",
    period: "2023",
    location: "Panchagarh, Bangladesh",
    description:
      "Completed HSC in the Science division with emphasis on mathematics, physics, and ICT, building a strong foundation for future studies in technology."
  }
],


    // ✅ FULL PROJECTS ARRAY — NO SPREAD OPERATOR
    projects: [
        {
            id: 1,
            title: "HomeNest — Full-Stack Real Estate Platform",
            category: "Full Stack",
            technologies: [
                "Next.js",
                "Firebase Auth",
                "Tailwind CSS",
                "MongoDB",
                "Node.js",
                "Express"
            ],
            image: "/images/homenest.png",
            description:
                "A full-stack real estate application where users can browse properties, filter listings, write reviews, manage their dashboard, and authenticate securely.",
            live: "https://home-nest-beta.vercel.app/",
            github: "https://github.com/engsanjid/HomeNest"
        },

        {
            id: 2,
            title: "GameHub — Indie Game Library",
            category: "Frontend",
            technologies: [
                "React",
                "Tailwind CSS",
                "Firebase Auth",
                "Framer Motion",
                "React Router"
            ],
            image: "/images/gamehub1.png",
            description:
                "A modern indie game platform featuring authentication, category-based game browsing, dynamic pages, profile updates, and protected routes.",
            live: "https://cool-salmiakki-fd45d4.netlify.app/",
            github: "https://github.com/engsanjid/GameHub"
        },

        {
            id: 3,
            title: "Emergency Hotline UI",
            category: "Frontend",
            technologies: ["HTML", "CSS", "JavaScript"],
            image: "/public/images/emergency .png",
            description:
                "A responsive emergency hotline interface featuring call history, copy-to-clipboard, alert system, and a coin deduction logic for each simulated call.",
            live: "https://engsanjid.github.io/Emergency-Hotline/",
            github: "https://github.com/engsanjid/Emergency-Hotline"
        }
    ],

    skills: {
        develop: {
            title: "DEVELOP",
            description: "Full-stack development with modern JavaScript technologies",
            details:
                "Building performant and scalable applications using React, Next.js, Node.js, Express.js, and MongoDB.",
            tools: [
                "JavaScript",
                "TypeScript",
                "React",
                "Next.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "Firebase",
                "TailwindCSS"
            ]
        },

        design: {
            title: "DESIGN",
            description: "Modern UI/UX and responsive layout design",
            details:
                "Designing clean, minimal, and user-friendly interfaces using Figma, Tailwind, and accessibility-focused layout systems.",
            tools: ["UI Design", "Figma", "Responsive Design"]
        }
    },

    // ✅ Correct contact object — outside skills
    contact: {
        email: "mdsanjidi36@gmail.com",
        github: "https://github.com/engsanjid",
        linkedin: "https://www.linkedin.com/in/md-sanjid-islam-146472308/",
        facebook: "https://www.facebook.com/sanjid.sanjid.311",
        instagram: "https://www.instagram.com/mdsanjid956/"
    }
};
