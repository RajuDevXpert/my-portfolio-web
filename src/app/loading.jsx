export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 animate-pulse space-y-8">
      <div className="h-10 w-64 rounded-full bg-muted mx-auto" />
      <div className="h-16 w-3/4 max-w-2xl rounded-2xl bg-muted mx-auto" />
      <div className="h-6 w-2/3 max-w-xl rounded-xl bg-muted mx-auto" />
      <div className="grid gap-6 md:grid-cols-3 pt-8">
        <div className="h-48 rounded-3xl bg-muted" />
        <div className="h-48 rounded-3xl bg-muted" />
        <div className="h-48 rounded-3xl bg-muted" />
      </div>
    </div>
  );
}
