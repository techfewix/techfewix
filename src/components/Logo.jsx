import { Link } from "react-router";

export default function Logo() {
  return (
    <Link
      to="/"
      aria-label="Techfewix - IT Consultancy and Solutions"
      className="inline-flex items-center"
    >
      {/* Brand Icon */}
      <img
        src="/techfewix-icon.webp"
        alt="Techfewix"
        className="h-18 w-18 object-contain"
      />

      {/* Brand Text */}
      <span className="flex flex-col justify-center leading-none">
        <span
          className="font-display text-[1.25rem] font-bold tracking-tight
          text-slate-900 dark:text-white"
        >
          Techfewi<span className="text-grad">X</span>
        </span>

        <span
          className="mt-[5px] text-[8px] sm:text-[9px] font-semibold
          tracking-[0.17em] uppercase whitespace-nowrap
          text-slate-500 dark:text-slate-400"
        >
          IT Consultancy &amp; Solutions
        </span>
      </span>
    </Link>
  );
}