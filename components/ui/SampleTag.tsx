export function SampleTag({ label = "Illustrative" }: { label?: string }) {
  return (
    <span className="tag-sample" title="Sample data. Replace with real figures (see CONTENT_GAPS.md)">
      <span aria-hidden="true">◌</span>
      {label}
    </span>
  );
}
