import { t } from "@lingui/macro";
import { PlusIcon } from "@phosphor-icons/react";
import { Card, KeyboardShortcut } from "@reactive-resume/ui";
import { cn } from "@reactive-resume/utils";
import { useState } from "react";

import { DigiPoolLoginDialog } from "../../../_dialogs/digipool-login";
import { CreateWithDigiPoolDialog } from "../../../_dialogs/create-with-digipool";
import { isDigiPoolLoggedIn } from "@/client/services/digipool/auth";

export const CreateResumeCardPublic = () => {
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleCreate = () => {
    console.log("Create resume clicked - checking DigiPool login");
    if (isDigiPoolLoggedIn()) {
      // User is already logged in, open create dialog
      setIsCreateDialogOpen(true);
    } else {
      // User needs to login first
      setIsLoginDialogOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoginDialogOpen(false);
    setIsCreateDialogOpen(true);
  };

  return (
    <Card
      className={cn(
        "relative flex aspect-[1/1.4142] scale-100 cursor-pointer items-center justify-center bg-secondary/50 p-0 transition-transform active:scale-95 hover:bg-secondary/70",
        "border-dashed border-primary/50"
      )}
      onClick={handleCreate}
    >
      <PlusIcon size={64} weight="thin" />

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end space-y-0.5 p-4 pt-12",
          "bg-gradient-to-t from-background/80 to-transparent",
        )}
      >
        <h4 className="font-medium">
          {t`Create a new resume`}
          {/* eslint-disable-next-line lingui/no-unlocalized-strings */}
          <KeyboardShortcut className="ml-2">^N</KeyboardShortcut>
        </h4>

        <p className="text-xs opacity-75">{t`Login with DigiPool to start`}</p>
      </div>

      <DigiPoolLoginDialog
        isOpen={isLoginDialogOpen}
        onClose={() => setIsLoginDialogOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      <CreateWithDigiPoolDialog
        isOpen={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
      />
    </Card>
  );
};
