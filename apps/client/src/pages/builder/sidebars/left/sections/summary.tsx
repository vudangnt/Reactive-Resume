import { t } from "@lingui/macro";
import { PencilSimpleIcon } from "@phosphor-icons/react";
import { defaultSections } from "@reactive-resume/schema";
import { Input, RichInput } from "@reactive-resume/ui";
import { cn } from "@reactive-resume/utils";
import { useState } from "react";

import { AiActions } from "@/client/components/ai-actions";
import { useResumeStore } from "@/client/stores/resume";

import { SectionIcon } from "./shared/section-icon";
import { SectionOptions } from "./shared/section-options";

export const SummarySection = () => {
  const [isEditingName, setIsEditingName] = useState(false);
  const setValue = useResumeStore((state) => state.setValue);
  const section = useResumeStore(
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    (state) => state.resume.data.sections.summary ?? defaultSections.summary,
  );

  return (
    <section id="summary" className="grid gap-y-6">
      <header className="flex items-center justify-between gap-x-4">
        <div className="flex flex-1 items-center gap-x-4">
          <SectionIcon id="summary" size={18} />
          {isEditingName ? (
            <Input
              autoFocus
              value={section.name}
              onChange={(e) => setValue("sections.summary.name", e.target.value)}
              onBlur={() => setIsEditingName(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === "Escape") {
                  setIsEditingName(false);
                }
              }}
              className="h-9 text-lg font-bold lg:text-xl"
            />
          ) : (
            <div className="group flex items-center gap-x-2">
              <h2 
                className="line-clamp-1 cursor-pointer text-2xl font-bold hover:text-primary lg:text-3xl transition-colors"
                onClick={() => setIsEditingName(true)}
                title={t`Click to edit`}
              >
                {section.name}
              </h2>
              <PencilSimpleIcon 
                size={16} 
                weight="bold"
                className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                onClick={() => setIsEditingName(true)}
              />
            </div>
          )}
        </div>

        <div className="flex items-center gap-x-2">
          <SectionOptions id="summary" />
        </div>
      </header>

      <main className={cn(!section.visible && "opacity-50")}>
        <RichInput
          content={section.content}
          footer={(editor) => (
            <AiActions
              value={editor.getText()}
              onChange={(value) => {
                editor.commands.setContent(value, true);
                setValue("sections.summary.content", value);
              }}
            />
          )}
          onChange={(value) => {
            setValue("sections.summary.content", value);
          }}
        />
      </main>
    </section>
  );
};
