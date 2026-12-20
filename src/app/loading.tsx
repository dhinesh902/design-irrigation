export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4 py-20">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#D5E5E9] border-t-[#102D3A]" />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#627D89]">
          Loading Design Irrigation...
        </p>
      </div>
    </div>
  );
}
