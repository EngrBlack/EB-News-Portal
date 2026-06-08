import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { HiArrowSmallLeft } from "react-icons/hi2";

function NotFound() {
  const { pathname } = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="relative mb-8 select-none">
        <span className="text-[10rem] font-black leading-none tracking-tighter text-primary/5 sm:text-[14rem]">
          404
        </span>
        <span className="absolute inset-0 flex items-center justify-center text-6xl font-bold tracking-tight text-foreground sm:text-7xl">
          4
          <span className="mx-1 inline-block animate-bounce text-primary">
            0
          </span>
          4
        </span>
      </div>

      <h1 className="mb-2 text-2xl font-semibold text-foreground">
        Page not found
      </h1>
      <p className="mb-8 max-w-md text-center text-muted-foreground">
        Sorry, we couldn't find{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
          {pathname}
        </code>
        . It might have been moved or no longer exists.
      </p>

      <a
        href="/"
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:opacity-90 hover:shadow-md"
      >
        <HiArrowSmallLeft />
        Back to Home
      </a>
    </div>
  );
}

export default NotFound;
