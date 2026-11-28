"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useRef } from "react";
import {
  BookOpen,
  Home,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode,
  Globe,
  Palette,
  Server,
  FileSearch,
} from "lucide-react";
import { GlobalTopicSearch } from "./GlobalTopicSearch";
import { ThemeToggle } from "./ThemeToggle";
import { CustomUserMenu } from "./CustomUserMenu";
import { BugReport } from "./BugReport";
import { useAuth } from "@/contexts/AuthContext";
import { useSearchIndex } from "@/hooks/useSearchIndex";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileCode,
  Palette,
  Braces,
  Code: Code2,
  Server,
  Cpu,
  Globe,
  Database,
};

function NavbarAuthControls() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <CustomUserMenu />;
  }

  return (
    <Link
      href="/sign-in"
      className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
    >
      Sign in
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { searchIndex } = useSearchIndex();
  const prefetchedRef = useRef<Set<string>>(new Set());
  const navCategories = categories.filter((category) => category.available);
  const isAuthPage =
    pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up");
  const showNavbarSearch = !isAuthPage;

  const prefetch = useCallback(
    (href: string) => {
      if (prefetchedRef.current.has(href)) {
        return;
      }
      prefetchedRef.current.add(href);
      router.prefetch(href);
    },
    [router]
  );

  const groups = Array.from(new Set(navCategories.map((c) => c.group)));

  function isGroupActive(group: string) {
    return navCategories.some(
      (c) =>
        c.group === group &&
        (pathname === `/${c.id}` || pathname.startsWith(`/${c.id}/`)),
    );
  }

  return (
    <header className="sticky top-0 z-[70] w-full border-b bg-background">
      <div className="flex h-14 items-center px-4 md:px-6">
        <Link
          href="/"
          aria-label="Interview Handbook home"
          className="mr-4 flex shrink-0 items-center gap-2"
        >
          <BookOpen className="h-5 w-5 shrink-0 text-primary" />
          <span className="hidden truncate text-lg font-bold xl:inline">
            Interview Handbook
          </span>
        </Link>

        {isAuthPage ? (
          <div className="hidden flex-1 lg:block" />
        ) : (
          <nav
            aria-label="Desktop category navigation"
            className="hidden min-w-0 flex-1 items-center lg:flex"
          >
            <div className="flex items-center gap-1 px-1 text-sm whitespace-nowrap">
              <Link
                href="/"
                className={cn(
                  "relative rounded-md px-2 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary/70 after:transition-transform after:duration-200",
                  pathname === "/"
                    ? "text-primary after:scale-x-100"
                    : "text-muted-foreground hover:text-foreground hover:after:scale-x-100"
                )}
              >
                <span className="flex items-center gap-1.5">
                  <Home className="h-3.5 w-3.5" />
                </span>
              </Link>
              {groups.map((group) => {
                const groupActive = isGroupActive(group);
                return (
                  <div key={group} className="relative group">
                    <button
                      className={cn(
                        "relative rounded-md px-2 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:transition-transform after:duration-200",
                        groupActive
                          ? "text-primary after:scale-x-100 after:bg-primary/70"
                          : "text-muted-foreground hover:text-foreground after:scale-x-0 after:bg-primary/70 group-hover:after:scale-x-100"
                      )}
                    >
                      {group}
                    </button>
                    <div className="absolute left-0 top-full mt-1.5 w-56 rounded-xl border bg-popover p-1 shadow-xl z-50 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-150 translate-y-1 group-hover:translate-y-0">
                      <div className="px-3 pb-1 pt-2">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
                          {group}
                        </p>
                      </div>
                      {navCategories
                        .filter((c) => c.group === group)
                        .map((category) => {
                          const href = `/${category.id}`;
                          const isActive =
                            pathname === href ||
                            pathname.startsWith(`${href}/`);
                          const Icon =
                            iconMap[category.icon] || BookOpen;
                          return (
                            <Link
                              key={category.id}
                              href={href}
                              onMouseEnter={() => prefetch(href)}
                              onFocus={() => prefetch(href)}
                              onTouchStart={() => prefetch(href)}
                              className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150",
                                isActive
                                  ? "bg-primary/10 text-primary"
                                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
                              )}
                            >
                              <span className={cn(
                                "flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-150",
                                isActive
                                  ? "bg-primary/15 text-primary"
                                  : "bg-muted/60 text-muted-foreground"
                              )}>
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <span className="truncate">{category.title}</span>
                            </Link>
                          );
                        })}
                    </div>
                  </div>
                );
              })}
              <div className="hidden items-center xl:flex">
                <a
                  href="https://codebattle.tejaverse.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "relative flex items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span aria-hidden className="shine-sweep-layer" />
                  <span
                    aria-hidden
                    className="text-[10px] font-black leading-none text-emerald-400"
                  >
                    {"</>"}
                  </span>
                  <span>
                    <span className="text-foreground">Code</span>
                    <span className="text-emerald-400">Battle</span>
                  </span>
                  <span className="absolute top-0 right-0 z-10 rounded-full bg-primary px-1.5 py-0.5 text-[6px] font-bold uppercase leading-none text-primary-foreground shadow-sm ring-2 ring-background">
                    New
                  </span>
                </a>
                <span
                  className="relative flex cursor-not-allowed items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground/40"
                  title="Coming soon"
                >
                  <FileSearch className="h-3.5 w-3.5" />
                  Code Trace
                  <span className="absolute top-0 right-0 z-10 rounded-full bg-muted px-1.5 py-0.5 text-[6px] font-bold uppercase leading-none text-muted-foreground">
                    Soon
                  </span>
                </span>
              </div>
            </div>
          </nav>
        )}

        <div className="relative z-20 ml-auto flex shrink-0 items-center gap-2 bg-background pl-3">
          {showNavbarSearch ? (
            <div className="hidden lg:block">
              <GlobalTopicSearch
                searchIndex={searchIndex}
                shortcutEnabled
                variant="nav"
              />
            </div>
          ) : null}
          {!isAuthPage ? <BugReport /> : null}
          {!isAuthPage ? <NavbarAuthControls /> : null}
          <ThemeToggle />
        </div>
      </div>

      {showNavbarSearch ? (
        <div className="px-4 pb-3 md:px-6 lg:hidden">
          <GlobalTopicSearch mobile searchIndex={searchIndex} variant="nav" />
        </div>
      ) : null}
    </header>
  );
}
