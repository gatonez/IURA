import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BreakingBanner } from "@/components/sections/BreakingBanner";
import { HeroFeatured } from "@/components/sections/HeroFeatured";
import { CategoryStrip } from "@/components/sections/CategoryStrip";
import { ArticleGrid } from "@/components/sections/ArticleGrid";
import { Sidebar } from "@/components/sections/Sidebar";
import { MembersSection } from "@/components/sections/MembersSection";

export default function Home() {
  return (
    <>
      <BreakingBanner />
      <Header />

      <main>
        {/* Hero */}
        <div className="max-w-7xl mx-auto px-4">
          <HeroFeatured />
        </div>

        <div className="copper-rule" />

        {/* Practice areas */}
        <CategoryStrip />

        {/* Publications + sidebar */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 pb-12">
            <ArticleGrid />
            <Sidebar />
          </div>
        </div>

        {/* Members */}
        <MembersSection />
      </main>

      <Footer />
    </>
  );
}
