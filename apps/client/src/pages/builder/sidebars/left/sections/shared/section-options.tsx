import { plural, t } from "@lingui/macro";
import {
  ArrowCounterClockwiseIcon,
  BroomIcon,
  ColumnsIcon,
  DotsThreeIcon,
  EyeIcon,
  EyeSlashIcon,
  PencilSimpleIcon,
  PlusIcon,
  TrashSimpleIcon,
} from "@phosphor-icons/react";
import type { SectionKey, SectionWithItem } from "@reactive-resume/schema";
import { defaultSections } from "@reactive-resume/schema";
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Input,
  Tooltip,
} from "@reactive-resume/ui";
import { cn } from "@reactive-resume/utils";
import get from "lodash.get";
import { useMemo } from "react";

import { useDialog } from "@/client/stores/dialog";
import { useResumeStore } from "@/client/stores/resume";

type Props = { id: SectionKey };

export const SectionOptions = ({ id }: Props) => {
  const { open } = useDialog(id);

  const setValue = useResumeStore((state) => state.setValue);
  const removeSection = useResumeStore((state) => state.removeSection);

  const originalName = get(defaultSections, `${id}.name`, "") as SectionWithItem;
  const section = useResumeStore((state) => get(state.resume.data.sections, id)) as SectionWithItem;

  const hasItems = useMemo(() => "items" in section, [section]);
  const isCustomSection = useMemo(() => id.startsWith("custom"), [id]);

  const onCreate = () => {
    open("create", { id });
  };

  const toggleSeperateLinks = (checked: boolean) => {
    setValue(`sections.${id}.separateLinks`, checked);
  };

  const toggleVisibility = () => {
    setValue(`sections.${id}.visible`, !section.visible);
  };

  const onResetName = () => {
    setValue(`sections.${id}.name`, originalName);
  };

  const onChangeColumns = (value: string) => {
    setValue(`sections.${id}.columns`, Number(value));
  };

  const onResetItems = () => {
    setValue(`sections.${id}.items`, []);
  };

  const onRemove = () => {
    removeSection(id);
  };

  return (
    <>
      {/* Level 1 Actions - Direct Buttons */}
      {hasItems && (
        <Tooltip content={t`Add a new item`}>
          <Button variant="ghost" size="icon" onClick={onCreate}>
            <PlusIcon size={18} weight="bold" />
          </Button>
        </Tooltip>
      )}

      <Tooltip content={section.visible ? t`Hide section` : t`Show section`}>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleVisibility}
          className={cn(!section.visible && "text-muted-foreground")}
        >
          {section.visible ? <EyeIcon size={18} weight="bold" /> : <EyeSlashIcon size={18} weight="bold" />}
        </Button>
      </Tooltip>

      {hasItems && (
        <Tooltip content={t`Reset items`}>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onResetItems}
            disabled={!hasItems}
          >
            <BroomIcon size={18} weight="bold" />
          </Button>
        </Tooltip>
      )}

      {isCustomSection && (
        <Tooltip content={t`Remove section`}>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onRemove}
            className="text-error hover:text-error"
          >
            <TrashSimpleIcon size={18} weight="bold" />
          </Button>
        </Tooltip>
      )}

      {/* Level 2 Options - Dropdown Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <DotsThreeIcon size={18} weight="bold" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <PencilSimpleIcon />
              <span className="ml-2">{t`Rename Section`}</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <div className="relative p-2">
                <Input
                  id={`sections.${id}.name`}
                  value={section.name}
                  placeholder={t`Section name`}
                  onChange={(event) => {
                    setValue(`sections.${id}.name`, event.target.value);
                  }}
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute right-2 top-2 h-8 w-8"
                  onClick={onResetName}
                  title={t`Reset to default name`}
                >
                  <ArrowCounterClockwiseIcon size={14} />
                </Button>
              </div>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <ColumnsIcon />
              <span className="ml-2">{t`Columns`}</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup value={`${section.columns}`} onValueChange={onChangeColumns}>
                {Array.from({ length: 5 }, (_, i) => i + 1).map((value) => (
                  <DropdownMenuRadioItem key={value} value={`${value}`}>
                    {value} {plural(value, { one: "Column", other: "Columns" })}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          {hasItems && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={section.separateLinks}
                onCheckedChange={toggleSeperateLinks}
              >
                <span className="ml-0">{t`Separate Links`}</span>
              </DropdownMenuCheckboxItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
