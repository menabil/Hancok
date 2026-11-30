import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-1 items-center justify-center px-[15px] py-[120px]">
      <Container className="flex max-w-md flex-col items-center gap-4 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-ink-800 border-t-brand" />
        <p className="font-oswald text-[16px] uppercase tracking-[2px] text-muted">
          Loading content...
        </p>
      </Container>
    </div>
  );
}
