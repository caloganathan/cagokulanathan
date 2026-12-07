import Link from "next/link";

export function GeneralDisclaimer({ className }: { className?: string }) {
  return (
    <p className={className}>
      The information provided is intended for general and informational purposes only. For tailored assistance,{" "}
      <Link className="text-[var(--link)] underline underline-offset-4" href="/contact">
        contact us
      </Link>
      .
    </p>
  );
}
