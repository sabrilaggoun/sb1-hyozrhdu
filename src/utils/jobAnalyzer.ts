import { GoogleGenerativeAI } from '@google/generative-ai';
import { JobRequirements } from '../types';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const analyzeJobDescription = async (jobDescription: string): Promise<JobRequirements> => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
Analyze the following job description and extract structured information. Return ONLY a valid JSON object with the following structure:

{
  "title": "extracted job title",
  "company": "extracted company name or 'Not specified'",
  "requiredSkills": ["array of required technical skills and technologies"],
  "preferredSkills": ["array of preferred/nice-to-have skills"],
  "experience": "required years of experience",
  "education": "education requirements",
  "responsibilities": ["array of main job responsibilities"],
  "keywords": ["array of important keywords for ATS optimization"]
}

Guidelines:
- Extract only skills, technologies, and keywords that are explicitly mentioned
- Be specific with technical skills (e.g., "React.js", "Node.js", not just "programming")
- Include soft skills only if explicitly mentioned
- Keywords should be terms that would help with ATS (Applicant Tracking System) matching
- If information is not available, use appropriate defaults

Job Description:
${jobDescription}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean the response to extract JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from AI');
    }
    
    const analysisResult = JSON.parse(jsonMatch[0]);
    
    // Validate and ensure required fields exist
    const jobRequirements: JobRequirements = {
      title: analysisResult.title || 'Position',
      company: analysisResult.company || 'Company',
      requiredSkills: Array.isArray(analysisResult.requiredSkills) ? analysisResult.requiredSkills : [],
      preferredSkills: Array.isArray(analysisResult.preferredSkills) ? analysisResult.preferredSkills : [],
      experience: analysisResult.experience || 'Not specified',
      education: analysisResult.education || 'Not specified',
      responsibilities: Array.isArray(analysisResult.responsibilities) ? analysisResult.responsibilities : [],
      keywords: Array.isArray(analysisResult.keywords) ? analysisResult.keywords : []
    };

    return jobRequirements;
    
  } catch (error) {
    console.error('Error analyzing job description:', error);
    
    // Fallback to basic keyword extraction if AI fails
    const words = jobDescription.toLowerCase().split(/\s+/);
    const commonTechSkills = [
      'javascript', 'typescript', 'react', 'node.js', 'python', 'java', 'aws', 
      'docker', 'kubernetes', 'mongodb', 'postgresql', 'git', 'agile', 'scrum'
    ];
    
    const foundSkills = commonTechSkills.filter(skill => 
      jobDescription.toLowerCase().includes(skill)
    );
    
    return {
      title: 'Software Developer',
      company: 'Company',
      requiredSkills: foundSkills,
      preferredSkills: [],
      experience: 'Not specified',
      education: 'Not specified',
      responsibilities: ['Develop software applications'],
      keywords: foundSkills
    };
  }
};