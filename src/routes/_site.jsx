import { createFileRoute, Outlet } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import LaunchProvider from "@/components/site/LaunchProvider";
import PageTransition from "@/components/site/PageTransition";
import CustomCursor from "@/components/site/CustomCursor";
import ScrollProgress from "@/components/site/ScrollProgress";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <LaunchProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative flex min-h-screen flex-col overflow-x-clip bg-studio">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-[10px] focus:bg-navy focus:px-4 focus:py-2.5 focus:font-display focus:text-[14px] focus:font-medium focus:text-white"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <CustomCursor />
          <SiteHeader />
          <main id="main" className="flex-1">
            <PageTransition>
              <Outlet />
            </PageTransition>
          </main>
          <SiteFooter />
        </div>
      </MotionConfig>
    </LaunchProvider>
  );
}