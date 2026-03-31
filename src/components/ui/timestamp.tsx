export function PageTimestamp({ date }: { date: string }) {
  return (
    <span className="text-xs font-mono text-muted-foreground">
      Last updated {date}
    </span>
  );
}
