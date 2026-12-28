import { SortToggle } from "#/layout";

type BlogControlsProps = {
  newestFirst: boolean;
  onSortToggle: () => void;
};

export function BlogControls(props: BlogControlsProps) {
  return (
    <div className="flex gap-2 short:flex-col">
      <SortToggle newestFirst={props.newestFirst} onToggle={props.onSortToggle} />
    </div>
  );
}
