import { t } from "@lingui/macro";
import { PlusIcon } from "@phosphor-icons/react";
import { Button, KeyboardShortcut } from "@reactive-resume/ui";
import { cn } from "@reactive-resume/utils";
import { useState } from "react";

import { DigiPoolLoginDialog } from "../../../_dialogs/digipool-login";
import { CreateWithDigiPoolDialog } from "../../../_dialogs/create-with-digipool";
import { isDigiPoolLoggedIn } from "@/client/services/digipool/auth";

export const CreateResumeListItemPublic = () => {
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
    <div
      onClick={handleCreate}
      className={cn(
        "flex cursor-pointer items-center space-x-4 rounded-lg border border-dashed border-primary/50 bg-primary/5 p-4 transition-colors hover:bg-primary/10"
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
        <PlusIcon size={24} weight="thin" />
      </div>

      <div className="flex-1 space-y-1">
        <div className="flex items-center space-x-2">
          <h4 className="font-medium">
            {t`Create a new resume`}
            {/* eslint-disable-next-line lingui/no-unlocalized-strings */}
            <KeyboardShortcut className="ml-2">^N</KeyboardShortcut>
          </h4>
        </div>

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
    </div>
  );
};
