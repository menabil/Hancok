"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-1 items-center justify-center px-[15px] py-[120px]">
      <Container className="max-w-md text-center">
        <p className="font-barlow text-[80px] font-semibold uppercase leading-none text-brand">
          Error
        </p>
        <h1 className="mt-4 text-[30px] font-semibold uppercase leading-[38px] tracking-[2px] text-white">
          Something went wrong
        </h1>
        <p className="mt-4 text-[16px] leading-[26px] text-muted">
          An unexpected error occurred. You can try reloading the page.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button onClick={() => reset()}>Try Again</Button>
          <Link
            href="/"
            className="inline-flex items-center justify-center border border-brand bg-transparent px-[30px] py-[14px] font-oswald text-[16px] uppercase text-white transition duration-300 hover:bg-brand"
          >
            Go Home
          </Link>
        </div>
      </Container>
    </div>
  );
}
