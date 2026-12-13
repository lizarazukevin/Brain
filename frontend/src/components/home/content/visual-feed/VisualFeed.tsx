import { Session, FramedImage } from "#/layout";

import { ResumeAction } from "./ResumeAction";

type VisualFeedProps = {
  avatar: string | null;
  name: string;
  resume: string | null;
};

export function VisualFeed({ avatar, name, resume }: VisualFeedProps) {
  return (
    <Session title="VISUAL.FEED">
      <FramedImage
        src={avatar}
        alt={`Portrait of ${name}`}
        grayscale
        fallback={
          <div className="flex aspect-square items-center justify-center text-center text-xs text-gold/40">
            &gt; awaiting_visual_feed<span className="animate-blink">_</span>
          </div>
        }
      />
      {resume && (
        <div className="mx-auto w-full max-w-60 pb-6">
          <ResumeAction file_url={resume} />
        </div>
      )}
    </Session>
  );
}
