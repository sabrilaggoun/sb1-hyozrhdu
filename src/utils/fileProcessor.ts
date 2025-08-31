import { UserData } from '../types';

export const extractDataFromFile = async (file: File): Promise<UserData> => {
  // Simulate AI extraction process
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock extracted data - in a real app, this would use AI/ML to extract from actual file
  const mockData: UserData = {
    personalInfo: {
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      linkedin: "linkedin.com/in/johnsmith",
      portfolio: "johnsmith.dev"
    },
    summary: "Experienced software developer with 5+ years in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable applications and leading cross-functional teams.",
    experience: [
      {
        id: "1",
        title: "Senior Software Engineer",
        company: "TechCorp Inc",
        location: "San Francisco, CA",
        startDate: "Jan 2021",
        endDate: "Present",
        description: [
          "Led development of React-based web applications serving 100K+ users",
          "Implemented microservices architecture reducing response times by 40%",
          "Mentored junior developers and conducted code reviews"
        ],
        technologies: ["React", "Node.js", "AWS", "MongoDB"]
      },
      {
        id: "2",
        title: "Full Stack Developer",
        company: "StartupXYZ",
        location: "Palo Alto, CA",
        startDate: "Jun 2019",
        endDate: "Dec 2020",
        description: [
          "Built responsive web applications using React and Express.js",
          "Developed RESTful APIs and integrated third-party services",
          "Optimized database queries improving performance by 25%"
        ],
        technologies: ["React", "Express.js", "PostgreSQL", "Docker"]
      }
    ],
    education: [
      {
        id: "1",
        degree: "Bachelor of Science in Computer Science",
        institution: "Stanford University",
        location: "Stanford, CA",
        graduationDate: "May 2019",
        gpa: "3.8",
        honors: "Magna Cum Laude"
      }
    ],
    skills: [
      "JavaScript", "TypeScript", "React", "Node.js", "Python", "AWS", "Docker", 
      "MongoDB", "PostgreSQL", "Git", "Agile", "REST APIs"
    ],
    achievements: [
      "Led team of 5 developers on major product launch",
      "Reduced application load time by 50% through optimization",
      "Implemented CI/CD pipeline reducing deployment time by 75%"
    ],
    certifications: [
      "AWS Certified Solutions Architect",
      "Google Cloud Professional Developer"
    ]
  };

  return mockData;
};