import { ResumeData, JobDescription, EnhancementSuggestions } from '../types';

export const extractKeywords = (jobDescription: string): string[] => {
  // Simple keyword extraction - in a real app, this would use NLP
  const commonWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'will', 'would', 'could', 'should'];
  
  const words = jobDescription
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2 && !commonWords.includes(word));
    
  const wordCount: { [key: string]: number } = {};
  words.forEach(word => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });
  
  return Object.entries(wordCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 20)
    .map(([word]) => word);
};

export const calculateATSScore = (resumeData: ResumeData, keywords: string[]): number => {
  let score = 0;
  const maxScore = 100;
  
  // Check personal information completeness (20 points)
  const personalInfo = resumeData.personalInfo;
  if (personalInfo.name) score += 5;
  if (personalInfo.email) score += 5;
  if (personalInfo.phone) score += 5;
  if (personalInfo.location) score += 5;
  
  // Check summary (20 points)
  if (resumeData.summary && resumeData.summary.length > 50) {
    score += 20;
  } else if (resumeData.summary) {
    score += 10;
  }
  
  // Check experience (30 points)
  if (resumeData.experience.length > 0) {
    score += 15;
    const hasDetailedExperience = resumeData.experience.some(exp => 
      exp.title && exp.company && exp.description && exp.description.length > 50
    );
    if (hasDetailedExperience) score += 15;
  }
  
  // Check skills (20 points)
  if (resumeData.skills.length >= 5) {
    score += 20;
  } else if (resumeData.skills.length > 0) {
    score += 10;
  }
  
  // Keyword matching (10 points)
  const resumeText = `${resumeData.summary} ${resumeData.experience.map(exp => exp.description).join(' ')} ${resumeData.skills.join(' ')}`.toLowerCase();
  const matchedKeywords = keywords.filter(keyword => 
    resumeText.includes(keyword.toLowerCase())
  );
  const keywordScore = Math.min(10, (matchedKeywords.length / keywords.length) * 10);
  score += keywordScore;
  
  return Math.min(maxScore, Math.round(score));
};

export const analyzeResume = async (resumeData: ResumeData, jobDescription: JobDescription): Promise<EnhancementSuggestions> => {
  // Mock AI analysis - in a real app, this would call an AI service
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
  
  const keywords = extractKeywords(jobDescription.description);
  const resumeText = `${resumeData.summary} ${resumeData.experience.map(exp => exp.description).join(' ')} ${resumeData.skills.join(' ')}`.toLowerCase();
  
  const matchedSkills: string[] = [];
  const skillGaps: string[] = [];
  
  // Analyze skills
  keywords.forEach(keyword => {
    if (resumeText.includes(keyword.toLowerCase()) || resumeData.skills.some(skill => 
      skill.toLowerCase().includes(keyword.toLowerCase())
    )) {
      matchedSkills.push(keyword);
    } else {
      skillGaps.push(keyword);
    }
  });
  
  const suggestions: EnhancementSuggestions = {
    keywordSuggestions: [
      `Add "${skillGaps.slice(0, 3).join('", "')}" to your skills section if you have experience with them`,
      'Include more action verbs like "developed", "implemented", "optimized"',
      'Add quantifiable achievements (e.g., "increased efficiency by 25%")',
    ],
    improvementAreas: [
      'Consider adding more specific technical skills mentioned in the job description',
      'Include metrics and numbers to quantify your achievements',
      'Use industry-specific terminology from the job posting',
    ],
    skillGaps: skillGaps.slice(0, 10),
    matchedSkills: matchedSkills.slice(0, 10)
  };
  
  if (!resumeData.summary || resumeData.summary.length < 100) {
    suggestions.summaryImprovement = 'Write a more comprehensive summary that highlights your key qualifications and aligns with the job requirements';
  }
  
  return suggestions;
};