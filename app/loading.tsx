export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      <p className="mt-4 text-xs font-medium text-zinc-500 animate-pulse">
        Loading Blinzone...
      </p>
    </div>
  );
}
