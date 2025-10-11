import { Module } from "@nestjs/common";

import { AuthModule } from "@/server/auth/auth.module";
import { PrinterModule } from "@/server/printer/printer.module";

import { StorageModule } from "../storage/storage.module";
import { ResumeController } from "./resume.controller";
import { ResumeService } from "./resume.service";
import { ResumeParseController } from "./resume-parse.controller";
import { ResumeParseService } from "./resume-parse.service";

@Module({
  imports: [AuthModule, PrinterModule, StorageModule],
  controllers: [ResumeController, ResumeParseController],
  providers: [ResumeService, ResumeParseService],
  exports: [ResumeService],
})
export class ResumeModule {}
