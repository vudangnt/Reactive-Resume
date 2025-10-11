import { t, Trans } from "@lingui/macro";
import { cn } from "@reactive-resume/utils";

type Props = {
  className?: string;
};

export const Copyright = ({ className }: Props) => (
  <div
    className={cn(
      "prose prose-sm prose-zinc flex max-w-none flex-col gap-y-1 text-xs opacity-40 dark:prose-invert",
      className,
    )}
  >
    <span>
      <Trans>
        Powered by{" "}
        <a
          target="_blank"
          rel="noopener noreferrer nofollow"
          href="https://digisource.vn"
        >
          Digisource
        </a>
      </Trans>
    </span>
    <span>{t`Professional Resume Builder & Analysis Platform`}</span>
    <span>
      <Trans>
        © 2025 <a href="https://digisource.vn" target="_blank" rel="noopener noreferrer">Digisource Technology</a>. All rights reserved.
      </Trans>
    </span>

    <span className="mt-4 text-[10px]">
      {t`DigiPool Resume System`} {"v" + appVersion}
    </span>
  </div>
);
