import { UserData, TailoredCV, JobRequirements } from '../types';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const tailorCV = async (userData: UserData, jobDescription: string): Promise<TailoredCV> => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // First, analyze the job description
    const jobAnalysisPrompt = `
Analyze this job description and extract key information. Return ONLY valid JSON:

{
  "title": "job title",
  "company": "company name or 'Not specified'",
  "requiredSkills": ["required technical skills"],
  "preferredSkills": ["preferred skills"],
  "experience": "experience requirement",
  "education": "education requirement",
  "responsibilities": ["main responsibilities"],
  "keywords": ["ATS keywords"]
}

Job Description: ${jobDescription}
`;

    const jobAnalysisResult = await model.generateContent(jobAnalysisPrompt);
    const jobAnalysisText = await jobAnalysisResult.response.text();
    const jobMatch = jobAnalysisText.match(/\{[\s\S]*\}/);
    const jobRequirements: JobRequirements = jobMatch ? JSON.parse(jobMatch[0]) : {
      title: 'Position',
      company: 'Company',
      requiredSkills: [],
      preferredSkills: [],
      experience: 'Not specified',
      education: 'Not specified',
      responsibilities: [],
      keywords: []
    };

    // Now tailor the CV content using AI
    const tailoringPrompt = `
You are a professional CV writer. Tailor this person's CV to match the job requirements perfectly.

USER'S CURRENT DATA:
Name: ${userData.personalInfo.name}
Current Summary: ${userData.summary}
Skills: ${userData.skills.join(', ')}
Experience: ${userData.experience.map(exp => `${exp.title} at ${exp.company}: ${exp.description.join('; ')}`).join(' | ')}
Achievements: ${userData.achievements.join('; ')}

JOB REQUIREMENTS:
Title: ${jobRequirements.title}
Required Skills: ${jobRequirements.requiredSkills.join(', ')}
Responsibilities: ${jobRequirements.responsibilities.join('; ')}
Keywords: ${jobRequirements.keywords.join(', ')}

Return ONLY valid JSON with this structure:
{
  "summary": "rewritten professional summary that incorporates job keywords naturally",
  "skills": ["prioritized skills list with job-relevant skills first"],
  "achievements": ["enhanced achievements that highlight relevant experience"],
  "addedKeywords": ["keywords that were strategically added to improve ATS matching"]
}

Guidelines:
- Keep the person's actual experience truthful
- Naturally incorporate job keywords into descriptions
- Prioritize skills that match job requirements
- Enhance achievements to highlight relevant experience
- Make it ATS-friendly while remaining authentic
`;

    const tailoringResult = await model.generateContent(tailoringPrompt);
    const tailoringText = await tailoringResult.response.text();
    const tailoringMatch = tailoringText.match(/\{[\s\S]*\}/);
    
    let tailoredContent;
    if (tailoringMatch) {
      tailoredContent = JSON.parse(tailoringMatch[0]);
    } else {
      // Fallback if AI response is malformed
      tailoredContent = {
        summary: userData.summary,
        skills: userData.skills,
        achievements: userData.achievements,
        addedKeywords: []
      };
    }

    // Calculate match percentage based on actual skill overlap
    const userSkillsInJob = userData.skills.filter(skill => 
      jobRequirements.requiredSkills.some(reqSkill => 
        skill.toLowerCase().includes(reqSkill.toLowerCase()) || 
        reqSkill.toLowerCase().includes(skill.toLowerCase())
      )
    );
    const matchPercentage = jobRequirements.requiredSkills.length > 0 
      ? Math.min(95, Math.round((userSkillsInJob.length / jobRequirements.requiredSkills.length) * 100))
      : 75;

    return {
      userData,
      jobRequirements,
      tailoredContent: {
        summary: tailoredContent.summary,
        experience: userData.experience, // Keep original experience structure
        skills: tailoredContent.skills,
        achievements: tailoredContent.achievements
      },
      matchPercentage,
      addedKeywords: tailoredContent.addedKeywords || []
    };
    
  } catch (error) {
    console.error('Error tailoring CV:', error);
    
    // Fallback to original data if AI fails
    return {
      userData,
      jobRequirements: {
        title: 'Position',
        company: 'Company',
        requiredSkills: [],
        preferredSkills: [],
        experience: 'Not specified',
        education: 'Not specified',
        responsibilities: [],
        keywords: []
      },
      tailoredContent: {
        summary: userData.summary,
        experience: userData.experience,
        skills: userData.skills,
        achievements: userData.achievements
      },
      matchPercentage: 0,
      addedKeywords: []
    };
  }
};