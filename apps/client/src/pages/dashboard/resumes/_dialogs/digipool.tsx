import { zodResolver } from "@hookform/resolvers/zod";
import { t } from "@lingui/macro";
import { DatabaseIcon, MagnifyingGlassIcon, UserIcon, XIcon } from "@phosphor-icons/react";
import { Button } from "@reactive-resume/ui";
import { cn } from "@reactive-resume/utils";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useToast } from "@/client/hooks/use-toast";
import { useImportResume } from "@/client/services/resume/import";
import { DigiPoolService, type DigiPoolResumeData } from "@/client/services/digipool/digipool.service";
import { useDialog } from "@/client/stores/dialog";

const formSchema = z.object({
  resumeId: z.string().min(1, "Resume ID is required"),
});

type FormValues = z.infer<typeof formSchema>;

export const DigiPoolDialog = () => {
  const { toast } = useToast();
  const { isOpen, close } = useDialog("digipool");
  const { importResume, loading } = useImportResume();

  const [resumes, setResumes] = useState<DigiPoolResumeData[]>([]);
  const [loadingResumes, setLoadingResumes] = useState(false);
  const [selectedResume, setSelectedResume] = useState<DigiPoolResumeData | null>(null);

  const form = useForm<FormValues>({
    defaultValues: {
      resumeId: "",
    },
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (isOpen) {
      loadResumes();
    }
  }, [isOpen]);

  const loadResumes = async () => {
    try {
      setLoadingResumes(true);
      
      // Try to load from DigiPool API first
      try {
        const response = await DigiPoolService.searchResumes();
        if (response && response.length > 0) {
          setResumes(response.map(r => r.data));
          return;
        }
      } catch (apiError) {
        console.warn("DigiPool API not available, using mock data:", apiError);
      }
      
      // Fallback to mock data for demonstration
      const mockResumes: DigiPoolResumeData[] = [
        {
          resumeId: "8c63604b-aac5-418d-9b46-009dc070324e",
          candidateName: "Lê Văn Hạnh",
          detectedLevel: "Senior",
          detectedCategory: "Finance & Accounting",
          overallScore: 74,
          filename: "Lê Văn Hạnh.pdf",
          createdAt: "2025-10-11T04:20:54.000Z",
          wordCount: 1200,
          summary: "Experienced finance professional with 8+ years in accounting and financial analysis",
          strengths: [
            "Strong analytical skills",
            "Proficient in financial modeling",
            "Excellent communication skills"
          ],
          name: "Lê Văn Hạnh",
          email: "hanh.le@example.com",
          phone: "+84 123 456 789",
          github: "",
          skills: ["Excel", "SAP", "Financial Analysis", "Budget Planning"],
          linkedin: "https://linkedin.com/in/le-van-hanh",
          projects: [],
          education: [
            {
              university: "Đại học Kinh tế TP.HCM",
              degree: "Cử nhân Kế toán",
              year: "2015",
              gpa: "3.5"
            }
          ],
          portfolio: "",
          experience: [
            {
              company: "Công ty ABC",
              position: "Senior Accountant",
              duration: "2020 - Hiện nay",
              description: [
                "Quản lý báo cáo tài chính hàng tháng",
                "Phân tích chi phí và lợi nhuận",
                "Hỗ trợ lập kế hoạch ngân sách"
              ]
            }
          ],
          certifications: ["CPA", "CFA Level 1"],
          location: "TP.HCM, Việt Nam",
          phaseScores: {
            phase1Detection: {
              confidence: "High",
              details: ["Resume format detected", "Contact info found"]
            },
            coreScoring: 70,
            specializedScoring: 80,
            bonusFactors: 5
          },
          scoreInterpretation: "Strong candidate with relevant experience",
          priorityActions: ["Improve technical skills", "Add more achievements"],
          contactInfo: {
            email: "hanh.le@example.com",
            phone: "+84 123 456 789",
            linkedin: "https://linkedin.com/in/le-van-hanh"
          },
          detailedScores: {},
          detailedMaxScores: {},
          scoreDetails: {},
          improvements: [],
          recommendations: [],
          categoryStandards: [],
          categoryKeywords: [],
          scores: {
            experience: 75,
            skills: 70,
            education: 80,
            presentation: 65,
            achievements: 60
          }
        }
      ];
      
      setResumes(mockResumes);
      console.log("Mock resumes loaded:", mockResumes);
    } catch (error) {
      console.error("Error loading resumes:", error);
      toast({
        variant: "error",
        title: t`Failed to load resumes from DigiPool`,
        description: error instanceof Error ? error.message : "Unknown error occurred",
      });
    } finally {
      setLoadingResumes(false);
    }
  };

  const handleResumeSelect = async (resumeId: string) => {
    try {
      const response = await DigiPoolService.getResumeById(resumeId);
      setSelectedResume(response.data);
      form.setValue("resumeId", resumeId);
    } catch (error) {
      toast({
        variant: "error",
        title: t`Failed to load resume details`,
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  const handleImport = async () => {
    if (!selectedResume) return;

    try {
      // Ensure all arrays are defined with fallback to empty arrays
      const safeResume = {
        ...selectedResume,
        // Map fields correctly from API response
        name: selectedResume.candidateName || selectedResume.name || "",
        email: selectedResume.contactInfo?.email && selectedResume.contactInfo.email !== "Không tìm thấy" ? selectedResume.contactInfo.email : (selectedResume.email && selectedResume.email !== "Không tìm thấy" ? selectedResume.email : ""),
        phone: selectedResume.contactInfo?.phone && selectedResume.contactInfo.phone !== "Không tìm thấy" ? selectedResume.contactInfo.phone : (selectedResume.phone && selectedResume.phone !== "Không tìm thấy" ? selectedResume.phone : ""),
        linkedin: selectedResume.contactInfo?.linkedin && selectedResume.contactInfo.linkedin !== "Không tìm thấy" ? selectedResume.contactInfo.linkedin : (selectedResume.linkedin && selectedResume.linkedin !== "Không tìm thấy" ? selectedResume.linkedin : ""),
        summary: selectedResume.summary || "",
        location: selectedResume.location || "",
        detectedLevel: selectedResume.detectedLevel || "",
        detectedCategory: selectedResume.detectedCategory || "",
        // Ensure arrays
        experience: selectedResume.experience || [],
        education: selectedResume.education || [],
        skills: selectedResume.skills || [],
        certifications: selectedResume.certifications || [],
        projects: selectedResume.projects || [],
      };

      // Transform DigiPool data to Reactive Resume format
      const reactiveResumeData = {
        metadata: {
          template: "modern",
          layout: [
            [ // Page 1
              ["basics", "summary", "profiles"], // Left column
              ["experience", "education", "skills", "certifications", "projects"] // Right column
            ]
          ],
          css: {
            value: "",
            visible: true
          },
          page: {
            options: {
              breakLine: false,
              pageNumbers: true
            },
            format: "a4" as const,
            margin: 0.75
          },
          theme: {
            primary: "#2563eb",
            background: "#ffffff",
            text: "#000000"
          },
          typography: {
            font: {
              family: "Inter",
              size: 14,
              subset: "latin",
              variants: ["regular", "italic", "bold", "bold-italic"]
            },
            lineHeight: 1.5,
            hideIcons: false,
            underlineLinks: true
          },
          notes: ""
        },
        basics: {
          picture: {
            size: 100,
            url: "",
            aspectRatio: 1,
            borderRadius: 50,
            effects: {
              hidden: false,
              border: false,
              grayscale: false
            }
          },
          name: safeResume.name,
          headline: `${safeResume.detectedLevel} ${safeResume.detectedCategory}`,
          url: {
            label: "",
            href: ""
          },
          email: safeResume.email && safeResume.email !== "Không tìm thấy" ? safeResume.email : "",
          phone: safeResume.phone && safeResume.phone !== "Không tìm thấy" ? safeResume.phone : "",
          location: safeResume.location || "",
          summary: safeResume.summary || "",
          customFields: []
        },
        sections: {
          summary: {
            id: "summary" as const,
            content: safeResume.summary ? `<p>${safeResume.summary}</p>` : "",
            name: "Summary",
            columns: 1,
            separateLinks: true,
            visible: true
          },
          profiles: {
            id: "profiles" as const,
            name: "Profiles",
            columns: 1,
            separateLinks: true,
            visible: false,
            items: []
          },
          experience: {
            id: "experience" as const,
            name: "Experience",
            columns: 1,
            separateLinks: true,
            visible: true,
            items: safeResume.experience.map(exp => ({
              id: Math.random().toString(36).substring(2, 9),
              visible: true,
              company: exp.company,
              position: exp.position,
              location: "",
              date: exp.duration || "",
              summary: exp.description && exp.description.length > 0 
                ? `<ul>${exp.description.map(desc => `<li><p>${desc}</p></li>`).join('')}</ul>`
                : "",
              url: {
                label: "",
                href: ""
              }
            }))
          },
          education: {
            id: "education" as const,
            name: "Education",
            columns: 1,
            separateLinks: true,
            visible: true,
            items: safeResume.education.map(edu => ({
              id: Math.random().toString(36).substring(2, 9),
              visible: true,
              institution: edu.university,
              studyType: edu.degree,
              area: "",
              date: edu.year || "",
              score: edu.gpa || "",
              summary: "",
              url: {
                label: "",
                href: ""
              }
            }))
          },
          skills: {
            id: "skills" as const,
            name: "Skills",
            columns: 2,
            separateLinks: true,
            visible: true,
            items: safeResume.skills.map(skill => ({
              id: Math.random().toString(36).substring(2, 9),
              visible: true,
              name: skill,
              description: "",
              level: 5,
              keywords: []
            }))
          },
          certifications: {
            id: "certifications" as const,
            name: "Certifications",
            columns: 1,
            separateLinks: true,
            visible: true,
            items: safeResume.certifications.map(cert => ({
              id: Math.random().toString(36).substring(2, 9),
              visible: true,
              name: cert,
              issuer: "",
              date: "",
              summary: "",
              url: {
                label: "",
                href: ""
              }
            }))
          },
          projects: {
            id: "projects" as const,
            name: "Projects",
            columns: 1,
            separateLinks: true,
            visible: true,
            items: safeResume.projects.map(project => ({
              id: Math.random().toString(36).substring(2, 9),
              visible: true,
              name: project.name || "",
              description: "",
              summary: project.description || "",
              date: project.startDate ? `${project.startDate} - ${project.endDate || "Present"}` : "",
              url: {
                label: "",
                href: project.url || ""
              },
              keywords: []
            }))
          },
          awards: {
            id: "awards" as const,
            name: "Awards",
            columns: 1,
            separateLinks: true,
            visible: false,
            items: []
          },
          volunteer: {
            id: "volunteer" as const,
            name: "Volunteer",
            columns: 1,
            separateLinks: true,
            visible: false,
            items: []
          },
          publications: {
            id: "publications" as const,
            name: "Publications",
            columns: 1,
            separateLinks: true,
            visible: false,
            items: []
          },
          languages: {
            id: "languages" as const,
            name: "Languages",
            columns: 2,
            separateLinks: true,
            visible: false,
            items: []
          },
          interests: {
            id: "interests" as const,
            name: "Interests",
            columns: 2,
            separateLinks: true,
            visible: false,
            items: []
          },
          references: {
            id: "references" as const,
            name: "References",
            columns: 1,
            separateLinks: true,
            visible: false,
            items: []
          },
          custom: {}
        }
      };

      console.log("=== IMPORT DATA ===", JSON.stringify(reactiveResumeData, null, 2));
      
      await importResume({ data: reactiveResumeData });
      
      toast({
        variant: "success",
        title: t`Resume imported successfully`,
        description: t`Resume from DigiPool has been imported to Reactive Resume`,
      });

      close();
    } catch (error) {
      console.error("=== IMPORT ERROR ===", error);
      if (error && typeof error === 'object' && 'response' in error) {
        console.error("Response data:", (error as any).response?.data);
        console.error("Response status:", (error as any).response?.status);
      }
      toast({
        variant: "error",
        title: t`Failed to import resume`,
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={close}>
      <div className="w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-lg bg-background shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="flex h-full">
          {/* Left Panel - Resume List */}
          <div className="w-1/2 border-r border-border">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <DatabaseIcon size={24} />
                  <div>
                    <h2 className="text-xl font-semibold">{t`DigiPool Resumes`}</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {t`Select a resume to import from DigiPool`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={close}
                  className="p-2 hover:bg-muted rounded-md transition-colors"
                  aria-label="Close dialog"
                >
                  <XIcon size={20} />
                </button>
              </div>
            </div>

            <div className="p-4">
              <div className="relative mb-4">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="text"
                  placeholder={t`Search resumes...`}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-md bg-background"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {loadingResumes ? (
                  <div className="text-center py-8 text-muted-foreground">
                    {t`Loading resumes...`}
                  </div>
                ) : resumes.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    {t`No resumes found`}
                  </div>
                ) : (
                  resumes.map((resume) => {
                    console.log("Rendering resume:", resume);
                    return (
                    <div
                      key={resume.resumeId}
                      onClick={() => handleResumeSelect(resume.resumeId)}
                      className={cn(
                        "p-4 border rounded-lg cursor-pointer transition-colors",
                        selectedResume?.resumeId === resume.resumeId
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <UserIcon size={20} className="text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium truncate">{resume.candidateName}</h3>
                          <p className="text-sm text-muted-foreground">
                            {resume.detectedLevel} • {resume.detectedCategory}
                          </p>
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="text-xs text-muted-foreground">
                              Score: {resume.overallScore}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {resume.filename}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Resume Details */}
          <div className="w-1/2">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold">{t`Resume Details`}</h3>
            </div>

            <div className="p-6 max-h-96 overflow-y-auto">
              {selectedResume ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium">{selectedResume.candidateName}</h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedResume.detectedLevel} • {selectedResume.detectedCategory}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium">Overall Score:</span>
                      <p className="text-2xl font-bold text-primary">{selectedResume.overallScore}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium">Word Count:</span>
                      <p className="text-lg">{selectedResume.wordCount}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm font-medium">Summary:</span>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-3">
                      {selectedResume.summary}
                    </p>
                  </div>

                  <div>
                    <span className="text-sm font-medium">Strengths:</span>
                    <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                      {selectedResume.strengths.slice(0, 3).map((strength, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-2">•</span>
                          <span className="line-clamp-2">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <UserIcon size={48} className="mx-auto mb-4 opacity-50" />
                  <p>{t`Select a resume to view details`}</p>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-border">
              <div className="flex space-x-2">
                <Button variant="outline" onClick={close} className="flex-1">
                  {t`Cancel`}
                </Button>
                <Button 
                  onClick={handleImport} 
                  disabled={!selectedResume || loading}
                  className="flex-1"
                >
                  {loading ? t`Importing...` : t`Import Resume`}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
