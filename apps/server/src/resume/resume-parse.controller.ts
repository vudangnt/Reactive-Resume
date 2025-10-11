import { Controller, Post, Body, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ResumeParseService } from './resume-parse.service';

@Controller('resume')
export class ResumeParseController {
  constructor(private readonly resumeParseService: ResumeParseService) {}

  @Post('parse-text')
  async parseText(@Body('text') text: string) {
    if (!text || text.trim().length === 0) {
      throw new BadRequestException('Text content is required');
    }

    try {
      const parsedData = await this.resumeParseService.parseResumeText(text);
      return {
        success: true,
        data: parsedData,
      };
    } catch (error) {
      return {
        success: false,
        data: {},
        error: error.message || 'Failed to parse resume text',
      };
    }
  }

  @Post('parse-file')
  @UseInterceptors(FileInterceptor('file'))
  async parseFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    try {
      const parsedData = await this.resumeParseService.parseResumeFile(file);
      return {
        success: true,
        data: parsedData,
      };
    } catch (error) {
      return {
        success: false,
        data: {},
        error: error.message || 'Failed to parse resume file',
      };
    }
  }
}

