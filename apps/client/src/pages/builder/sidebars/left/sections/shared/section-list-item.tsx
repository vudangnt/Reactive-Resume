import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { t } from "@lingui/macro";
import {
  CopySimpleIcon,
  DotsSixVerticalIcon,
  PencilSimpleIcon,
  TrashSimpleIcon,
} from "@phosphor-icons/react";
import { cn } from "@reactive-resume/utils";
import { motion } from "framer-motion";

export type SectionListItemProps = {
  id: string;
  title: string;
  visible?: boolean;
  description?: string;

  // Callbacks
  onUpdate?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  onToggleVisibility?: () => void;
};

export const SectionListItem = ({
  id,
  title,
  description,
  visible = true,
  onUpdate,
  onDuplicate,
  onDelete,
  onToggleVisibility,
}: SectionListItemProps) => {
  const { setNodeRef, transform, transition, attributes, listeners, isDragging } = useSortable({
    id,
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0.5 : undefined,
    zIndex: isDragging ? 100 : undefined,
    transition,
  };

  return (
    <motion.section
      ref={setNodeRef}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="group border-x border-t bg-secondary/10 first-of-type:rounded-t last-of-type:rounded-b last-of-type:border-b"
    >
      <div style={style} className="flex transition-opacity">
        {/* Drag Handle */}
        <div
          {...listeners}
          {...attributes}
          className={cn(
            "flex w-5 cursor-move items-center justify-center",
            !isDragging && "hover:bg-secondary",
          )}
        >
          <DotsSixVerticalIcon weight="bold" size={12} />
        </div>

        {/* List Item */}
        <div
          className={cn(
            "flex-1 cursor-pointer p-4 hover:bg-secondary-accent",
            !visible && "opacity-50",
          )}
          onClick={onUpdate}
        >
          <h4 className="font-medium leading-relaxed">{title}</h4>
          {description && <p className="text-xs leading-relaxed opacity-50">{description}</p>}
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
          {/* Visibility Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleVisibility?.();
            }}
            className={cn(
              "flex w-9 items-center justify-center transition-colors h-full",
              "hover:bg-primary/10",
              visible ? "text-primary" : "text-muted-foreground opacity-50",
            )}
            title={visible ? t`Hide` : t`Show`}
          >
            {visible ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 3.5c-3.8 0-6.5 3.3-7.5 4.5 1 1.2 3.7 4.5 7.5 4.5s6.5-3.3 7.5-4.5c-1-1.2-3.7-4.5-7.5-4.5zm0 7.5c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm0-5c-1.1 0-2 0.9-2 2s0.9 2 2 2 2-0.9 2-2-0.9-2-2-2z"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M13.5 2.5l-11 11 0.7 0.7 2.3-2.3c0.8 0.4 1.6 0.6 2.5 0.6 3.8 0 6.5-3.3 7.5-4.5-0.6-0.7-1.5-1.7-2.7-2.7l1.4-1.4-0.7-0.7zM8 11c-0.6 0-1.2-0.1-1.7-0.4l1.3-1.3c0.1 0 0.3 0 0.4 0 1.1 0 2-0.9 2-2 0-0.1 0-0.3 0-0.4l1.3-1.3c0.6 0.8 1 1.7 1 2.7 0 1.7-1.3 3-3 3zM2.5 8c0.5-0.6 1.2-1.4 2.1-2.1l1.4 1.4c-0.6 0.5-1 1.3-1 2.2 0 1.7 1.3 3 3 3 0.9 0 1.7-0.4 2.2-1l1.4 1.4c-0.9 0.7-2 1.1-3.1 1.1-3.8 0-6.5-3.3-7.5-4.5 0.4-0.5 0.9-1 1.5-1.5z"/>
              </svg>
            )}
          </button>

          {/* Edit Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onUpdate?.();
            }}
            className={cn(
              "flex w-9 items-center justify-center transition-colors h-full",
              "hover:bg-primary/10 hover:text-primary",
            )}
            title={t`Edit`}
          >
            <PencilSimpleIcon size={16} weight="bold" />
          </button>

          {/* Duplicate Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate?.();
            }}
            className={cn(
              "flex w-9 items-center justify-center transition-colors h-full",
              "hover:bg-primary/10 hover:text-primary",
            )}
            title={t`Duplicate`}
          >
            <CopySimpleIcon size={16} weight="bold" />
          </button>

          {/* Delete Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
            className={cn(
              "flex w-9 items-center justify-center transition-colors h-full",
              "hover:bg-error/10 hover:text-error",
            )}
            title={t`Delete`}
          >
            <TrashSimpleIcon size={16} weight="bold" />
          </button>
        </div>
      </div>
    </motion.section>
  );
};
