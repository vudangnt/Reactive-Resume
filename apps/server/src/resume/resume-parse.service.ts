import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class ResumeParseService {
  private readonly logger = new Logger(ResumeParseService.name);
  private readonly deepseekApiKey = process.env.DEEPSEEK_API_KEY;
  private readonly deepseekEndpoint = process.env.DEEPSEEK_API_ENDPOINT || 'https://api.deepseek.com/chat/completions';
  private readonly deepseekModel = process.env.DEEPSEEK_MODEL || 'deepseek-chat';

  async parseResumeText(text: string) {
    this.logger.log('📝 Parsing resume text with DeepSeek...');
    
    if (!this.deepseekApiKey) {
      this.logger.warn('⚠️ DEEPSEEK_API_KEY not configured');
      throw new Error('DeepSeek API key is not configured');
    }

    const prompt = `Analyze the following resume text and extract structured information. Return ONLY a valid JSON object with this exact structure (no additional text, no markdown):

{
  "basics": {
    "name": "Full name",
    "email": "email@example.com",
    "phone": "+123456789",
    "location": "City, Country",
    "url": "https://website.com",
    "headline": "Job title or professional headline",
    "summary": "Professional summary"
  },
  "experience": [
    {
      "company": "Company name",
      "position": "Job title",
      "location": "City, Country",
      "date": "Start - End",
      "summary": "Job description and achievements"
    }
  ],
  "education": [
    {
      "institution": "University name",
      "studyType": "Degree type",
      "area": "Field of study",
      "score": "GPA or score",
      "date": "Start - End"
    }
  ],
  "skills": ["skill1", "skill2", "skill3"],
  "certifications": ["Cert1", "Cert2"],
  "projects": [
    {
      "name": "Project name",
      "description": "Project description",
      "date": "Date",
      "url": "https://project.com"
    }
  ],
  "languages": [
    {
      "name": "Language name",
      "level": "Proficiency level"
    }
  ]
}

Resume text:
${text}`;

    try {
      const response = await axios.post(
        this.deepseekEndpoint,
        {
          model: this.deepseekModel,
          messages: [
            {
              role: 'system',
              content: 'You are a professional resume parser. Extract structured data from resumes and return ONLY valid JSON, no additional text or markdown.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 2000,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.deepseekApiKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const content = response.data.choices[0].message.content;
      this.logger.log('✅ DeepSeek response received');
      
      // Try to extract JSON from response
      let jsonContent = content.trim();
      
      // Remove markdown code blocks if present
      if (jsonContent.startsWith('```')) {
        jsonContent = jsonContent.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      }
      
      const parsedData = JSON.parse(jsonContent);
      return parsedData;
    } catch (error) {
      this.logger.error('❌ Error calling DeepSeek API:', error.response?.data || error.message);
      throw new Error('Failed to parse resume with DeepSeek: ' + (error.response?.data?.message || error.message));
    }
  }

  async parseResumeFile(file: Express.Multer.File) {
    this.logger.log(`📄 Parsing resume file: ${file.originalname}`);
    
    let text = '';
    
    // Extract text based on file type
    if (file.mimetype === 'application/pdf') {
      try {
        // Use pdfjs-dist (Mozilla's PDF.js library)
        const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');
        
        // Load the PDF document
        const loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(file.buffer),
          verbosity: 0,
        });
        
        const pdfDocument = await loadingTask.promise;
        const numPages = pdfDocument.numPages;
        
        this.logger.log(`📄 PDF has ${numPages} pages`);
        
        // Extract text from all pages
        const textPromises = [];
        for (let pageNum = 1; pageNum <= numPages; pageNum++) {
          textPromises.push(
            pdfDocument.getPage(pageNum).then(async (page: any) => {
              const textContent = await page.getTextContent();
              return textContent.items
                .map((item: any) => item.str)
                .join(' ');
            })
          );
        }
        
        const pageTexts = await Promise.all(textPromises);
        text = pageTexts.join('\n\n');
        
        this.logger.log(`✅ Extracted ${text.length} characters from PDF`);
      } catch (error) {
        this.logger.error('❌ Error parsing PDF:', error);
        this.logger.error(error.stack);
        throw new Error('Failed to extract text from PDF: ' + error.message);
      }
    } else if (file.mimetype === 'text/plain' || file.originalname.endsWith('.txt')) {
      text = file.buffer.toString('utf-8');
    } else if (
      file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.originalname.endsWith('.docx')
    ) {
      throw new Error('DOCX parsing not yet implemented. Please use PDF or TXT format.');
    } else {
      throw new Error('Unsupported file format. Please use PDF or TXT.');
    }

    if (!text || text.trim().length === 0) {
      throw new Error('No text content found in file');
    }

    this.logger.log(`📝 Extracted ${text.length} characters from file`);
    
    // Use the same parsing logic as text
    return this.parseResumeText(text);
  }
}

