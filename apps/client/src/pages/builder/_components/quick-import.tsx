import { t, Trans } from "@lingui/macro";
import { FileText, UploadSimple, CircleNotch, CheckCircle, WarningCircle, X } from "@phosphor-icons/react";
import { useState, useRef } from "react";
import { Button } from "@reactive-resume/ui";
import { DeepSeekService } from "@/client/services/deepseek/deepseek.service";
import { useResumeStore } from "@/client/stores/resume";

export const QuickImport = () => {
  const [mode, setMode] = useState<"text" | "file" | null>(null);
  const [text, setText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const setValue = useResumeStore((state) => state.setValue);

  // Debug log
  console.log('🔧 QuickImport rendered, isExpanded:', isExpanded);

  const handleTextParse = async () => {
    if (!text.trim()) {
      setError("Vui lòng nhập nội dung resume");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const result = await DeepSeekService.parseResumeText(text);
      
      if (result.success && result.data) {
        // Fill data into resume
        fillResumeData(result.data);
        setSuccess(true);
        setTimeout(() => {
          setIsExpanded(false);
          setText("");
        }, 2000);
      } else {
        setError(result.error || "Không thể parse resume");
      }
    } catch (err: any) {
      setError(err.message || "Đã xảy ra lỗi");
    } finally {
      setLoading(false);
    }
  };

  const handleFileParse = async () => {
    if (!selectedFile) {
      setError("Vui lòng chọn file");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const result = await DeepSeekService.parseResumeFile(selectedFile);
      
      if (result.success && result.data) {
        fillResumeData(result.data);
        setSuccess(true);
        setTimeout(() => {
          setIsExpanded(false);
          setSelectedFile(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        }, 2000);
      } else {
        setError(result.error || "Không thể parse resume file");
      }
    } catch (err: any) {
      setError(err.message || "Đã xảy ra lỗi");
    } finally {
      setLoading(false);
    }
  };

  const fillResumeData = (data: any) => {
    // Fill basics
    if (data.basics) {
      if (data.basics.name) setValue("basics.name", data.basics.name);
      if (data.basics.email) setValue("basics.email", data.basics.email);
      if (data.basics.phone) setValue("basics.phone", data.basics.phone);
      if (data.basics.location) setValue("basics.location", data.basics.location);
      if (data.basics.headline) setValue("basics.headline", data.basics.headline);
      if (data.basics.summary) setValue("basics.summary", data.basics.summary);
      if (data.basics.url) {
        setValue("basics.url.href", data.basics.url);
        setValue("basics.url.label", "Website");
      }
    }

    // Fill experience
    if (data.experience && data.experience.length > 0) {
      setValue("sections.experience.items", data.experience.map((exp: any) => ({
        id: Math.random().toString(36).substring(2, 9),
        visible: true,
        company: exp.company || "",
        position: exp.position || "",
        location: exp.location || "",
        date: exp.date || "",
        summary: exp.summary || "",
        url: { label: "", href: "" }
      })));
    }

    // Fill education
    if (data.education && data.education.length > 0) {
      setValue("sections.education.items", data.education.map((edu: any) => ({
        id: Math.random().toString(36).substring(2, 9),
        visible: true,
        institution: edu.institution || "",
        studyType: edu.studyType || "",
        area: edu.area || "",
        score: edu.score || "",
        date: edu.date || "",
        summary: "",
        url: { label: "", href: "" }
      })));
    }

    // Fill skills
    if (data.skills && data.skills.length > 0) {
      setValue("sections.skills.items", data.skills.map((skill: string) => ({
        id: Math.random().toString(36).substring(2, 9),
        visible: true,
        name: skill,
        description: "",
        level: 3,
        keywords: []
      })));
    }

    // Fill certifications
    if (data.certifications && data.certifications.length > 0) {
      setValue("sections.certifications.items", data.certifications.map((cert: string) => ({
        id: Math.random().toString(36).substring(2, 9),
        visible: true,
        name: cert,
        issuer: "",
        date: "",
        summary: "",
        url: { label: "", href: "" }
      })));
    }

    // Fill projects
    if (data.projects && data.projects.length > 0) {
      setValue("sections.projects.items", data.projects.map((proj: any) => ({
        id: Math.random().toString(36).substring(2, 9),
        visible: true,
        name: proj.name || "",
        description: proj.description || "",
        date: proj.date || "",
        summary: "",
        keywords: [],
        url: { label: "", href: proj.url || "" }
      })));
    }

    // Fill languages
    if (data.languages && data.languages.length > 0) {
      setValue("sections.languages.items", data.languages.map((lang: any) => ({
        id: Math.random().toString(36).substring(2, 9),
        visible: true,
        name: lang.name || "",
        description: lang.level || "",
        level: 3
      })));
    }
  };

  if (!isExpanded) {
    return (
      <div>
        <Button
          size="lg"
          variant="outline"
          onClick={() => setIsExpanded(true)}
          className="w-full gap-2"
        >
          <UploadSimple size={18} weight="duotone" />
          <Trans>Quick Import Resume</Trans>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold flex items-center gap-2">
          <UploadSimple size={18} weight="duotone" />
          <Trans>Quick Import Resume</Trans>
        </h3>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => {
            setIsExpanded(false);
            setText("");
            setError("");
            setSuccess(false);
            setMode(null);
          }}
          className="size-8"
        >
          <X size={16} />
        </Button>
      </div>

      {!mode && (
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={() => setMode("text")}
            className="gap-2"
          >
            <FileText size={16} weight="duotone" />
            <Trans>Paste Text</Trans>
          </Button>
          <Button
            variant="outline"
            onClick={() => setMode("file")}
            className="gap-2"
          >
            <UploadSimple size={16} weight="duotone" />
            <Trans>Upload File</Trans>
          </Button>
        </div>
      )}

      {mode === "text" && (
        <div className="space-y-3">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t`Paste nội dung resume vào đây...`}
            className="w-full h-40 px-3 py-2 text-sm border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={loading}
          />
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={handleTextParse}
              disabled={loading || !text.trim()}
              className="gap-2"
            >
              {loading ? (
                <>
                  <CircleNotch size={16} className="animate-spin" weight="bold" />
                  <Trans>Đang xử lý...</Trans>
                </>
              ) : (
                <>
                  <CheckCircle size={16} weight="duotone" />
                  <Trans>Parse & Fill</Trans>
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setMode(null);
                setText("");
                setError("");
              }}
              disabled={loading}
            >
              <Trans>Hủy</Trans>
            </Button>
          </div>
        </div>
      )}

      {mode === "file" && (
        <div className="space-y-3">
          <div 
            onClick={() => !loading && fileInputRef.current?.click()}
            className="w-full h-40 border-2 border-dashed rounded-md flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-secondary/50 transition-colors"
          >
            {selectedFile ? (
              <div className="text-center px-4">
                <FileText size={32} weight="duotone" className="mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium break-all">{selectedFile.name}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {(selectedFile.size / 1024).toFixed(1)} KB
                </p>
              </div>
            ) : (
              <div className="text-center px-4">
                <UploadSimple size={32} weight="duotone" className="mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm font-medium">
                  <Trans>Click để chọn file</Trans>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PDF, TXT (max 10MB)
                </p>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setSelectedFile(file);
                setError("");
              }
            }}
            disabled={loading}
          />
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={handleFileParse}
              disabled={loading || !selectedFile}
              className="gap-2"
            >
              {loading ? (
                <>
                  <CircleNotch size={16} className="animate-spin" weight="bold" />
                  <Trans>Đang xử lý...</Trans>
                </>
              ) : (
                <>
                  <CheckCircle size={16} weight="duotone" />
                  <Trans>Parse & Fill</Trans>
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setMode(null);
                setSelectedFile(null);
                setError("");
                if (fileInputRef.current) {
                  fileInputRef.current.value = "";
                }
              }}
              disabled={loading}
            >
              <Trans>Hủy</Trans>
            </Button>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-3 flex items-start gap-2 text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-md">
          <WarningCircle size={16} className="mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="mt-3 flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950 px-3 py-2 rounded-md">
          <CheckCircle size={16} />
          <Trans>Đã import thành công! Dữ liệu đã được fill vào các trường.</Trans>
        </div>
      )}
    </div>
  );
};

