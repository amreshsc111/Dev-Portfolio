import type { PortfolioConfig } from '@/types/portfolio.types';

export const portfolioConfig: PortfolioConfig = {
  name: "Amresh Kumar Chaudhary",
  title: "Dotnet Developer",
  description: "Passionate developer crafting elegant solutions to complex problems",
  email: "amresh.sac03@gmail.com",
  location: "Lalitpur, Nepal",
  
  social: {
    github: "https://github.com/amreshsc111",
    linkedin: "https://www.linkedin.com/in/amresh-kumar-chaudhary-6398a6176/",
    twitter: "https://twitter.com/amresh"
  },
  
  about: "I'm a full-stack developer with a passion for building scalable web applications. With expertise in C#, .NET Framework, .NET Core, MS-SQL Server, PostgreSQL, and modern JavaScript frameworks, I create user-centric solutions that make a difference.",
  
  skills: [
    { 
      category: "Frontend", 
      items: ["Angular", "Javascript", "Tailwind CSS"] 
    },
    { 
      category: "Backend", 
      items: ["C#", ".NET Framework", ".NET Core", "MS-SQL Server", "PostgreSQL"] 
    },
    { 
      category: "Tools", 
      items: ["Git", "Docker", "AWS", "Bun"] 
    }
  ],
  
  projects: [
    {
      title: "E-Commerce Platform",
      description: "A full-featured online shopping platform with payment integration and real-time inventory management.",
      tech: ["Next.js", "TypeScript", "Stripe", "MongoDB"],
      link: "https://example.com",
      github: "https://github.com/amresh/ecommerce"
    },
    {
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates and team collaboration features.",
      tech: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      link: "https://example.com",
      github: "https://github.com/amresh/taskapp"
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather application with location-based forecasts and interactive maps.",
      tech: ["React", "TypeScript", "OpenWeather API", "Tailwind"],
      link: "https://example.com",
      github: "https://github.com/amresh/weather"
    }
  ],
  
  experience: [
    {
      position: "Dotnet Developer",
      company: "Vanilla Transtechnor Pvt. Ltd.",
      location: "Kathmandu, Nepal",
      year: "May 2024 - Present",
      description: "Focused on creating responsive and user-friendly web interfaces using modern frameworks.",
      achievements: [
        "Developed 10+ landing pages with 95+ PageSpeed scores",
        "Implemented responsive designs for mobile-first approach",
        "Reduced page load time by 50% through optimization"
      ]
    },
    {
      position: "Junior Dotnet Developer",
      company: "Team Next ICT Solutions Pvt. Ltd.",
      location: "Lalitpur, Nepal",
      year: "November 2023 - April 2024",
      description: "Assisted in developing web applications and learning modern development practices.",
      achievements: [
        "Contributed to 2 production projects",
        "Learned Agile methodology and Scrum practices",
        "Participated in code reviews and pair programming"
      ]
    },
    {
      position: "Dotnet Intern",
      company: "Team Next ICT Solutions Pvt. Ltd.",
      location: "Lalitpur, Nepal",
      year: "May 2023 - October 2023",
      description: "First professional experience working with C#, .NET Framework, .NET Core, MS-SQL Server, PostgreSQL, and modern JavaScript frameworks.",
      achievements: [
        "Learned C# and .NET Framework",
        "Learned .NET Core and MS-SQL Server",
        "Learned version control with Git and GitHub",
        "Collaborated with development team in project enhancements"
      ]
    }
  ],
  
  education: [
    {
      degree: "Bachelor of Computer Science and Information Technology",
      institution: "Tribhuvan University",
      year: "2018 - 2023",
      description: "Graduated with First Division. Focus on Software Engineering and Web Development. Final year project on Blockchain-based land registration system."
    },
    {
      degree: "Higher Secondary Education (Science)",
      institution: "St. Xavier's College",
      year: "2014 - 2016",
      description: "Science stream with Biology. Secured First Division overall."
    }
  ]
};