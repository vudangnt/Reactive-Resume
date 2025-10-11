import { t } from "@lingui/macro";
import { DatabaseIcon, UserIcon } from "@phosphor-icons/react";
import { cn } from "@reactive-resume/utils";

import { useDialog } from "@/client/stores/dialog";

import { BaseCard } from "./base-card";

export const DigiPoolCard = () => {
  const { open } = useDialog("digipool");

  return (
    <BaseCard
      onClick={() => {
        open("create");
      }}
      className="border-blue-200 bg-blue-50 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950 dark:hover:bg-blue-900"
    >
      <div className="flex items-center justify-center space-x-2">
        <DatabaseIcon size={32} weight="thin" />
        <UserIcon size={32} weight="thin" />
      </div>

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end space-y-0.5 p-4 pt-12",
          "bg-gradient-to-t from-background/80 to-transparent",
        )}
      >
        <h4 className="line-clamp-1 font-medium">
          {t`Import from DigiPool`}
        </h4>

        <p className="line-clamp-1 text-xs opacity-75">
          {t`Import analyzed resumes from DigiPool`}
        </p>
      </div>
    </BaseCard>
  );
};
