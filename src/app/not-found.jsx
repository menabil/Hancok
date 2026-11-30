import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-1 items-center justify-center px-[15px] py-[120px]">
      <Container className="max-w-md text-center">
        <p className="font-barlow text-[80px] font-semibold uppercase leading-none text-brand">
          404
        </p>
        <h1 className="mt-4 text-[30px] font-semibold uppercase leading-[38px] tracking-[2px] text-white">
          Page not found
        </h1>
        <p className="mt-4 text-[16px] leading-[26px] text-muted">
          The page you are looking for does not exist.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
