export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <progress className="progress" value={value} max={100} aria-label={label}>
      {`${value}%`}
    </progress>
  );
}
