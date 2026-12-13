import { Markdown } from "#/components/ui";
import { Session } from "#/layout";

type ProfileBioProps = {
  content: string;
};

export function ProfileBio({ content }: ProfileBioProps) {
  return (
    <Session title="PROFILE.MD">
      <div className="docs-prose prose prose-invert prose-sm sm:prose-base max-w-2xl">
        <Markdown>{content}</Markdown>
      </div>
    </Session>
  );
}
