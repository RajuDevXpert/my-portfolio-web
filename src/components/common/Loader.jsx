export const PageLoader = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 animate-pulse space-y-6">
      <div className="h-10 w-56 rounded-full bg-muted mx-auto" />
      <div className="h-12 w-2/3 rounded-2xl bg-muted mx-auto" />
      <div className="h-48 rounded-3xl bg-muted" />
    </div>
  );
};

export const SectionLoader = () => {
  return (
    <div className="w-full py-20 flex flex-col items-center justify-center gap-4">
      <div className="h-10 w-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
      <p className="text-xs text-muted-foreground">Loading section...</p>
    </div>
  );
};
