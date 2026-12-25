export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4 py-20">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8BCBC1] border-t-[#123C46]" />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#3E626A]">
          Loading Design Irrigation...
        </p>
      </div>
    </div>
  );
}
