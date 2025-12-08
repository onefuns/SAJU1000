import { useLocation } from "wouter";
import { calculateSaju, getMatches } from "@/lib/saju-mock";
import { ElementChart } from "@/components/element-chart";
import { MatchList } from "@/components/match-list";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Compass, Sparkles } from "lucide-react";
import generatedImage from "@assets/generated_images/mystical_dark_oriental_background_with_constellation_patterns.png";
import { motion } from "framer-motion";

export default function Result() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const name = searchParams.get("name") || "Guest";
  const dateStr = searchParams.get("date") || new Date().toISOString();
  
  const profile = calculateSaju(name, new Date(dateStr));
  const matches = getMatches(profile);

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col p-4 md:p-8">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30 fixed"
        style={{ backgroundImage: `url(${generatedImage})` }}
      />
      <div className="absolute inset-0 z-0 bg-background/90 fixed" />

      <div className="relative z-10 w-full max-w-6xl mx-auto space-y-12 pb-20">
        <header className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => window.history.back()} className="text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" /> 다시 분석하기
          </Button>
          <h1 className="text-2xl font-display text-primary">운명 분석 결과</h1>
        </header>

        {/* User Profile Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-4xl font-serif text-foreground mb-2">
                <span className="text-primary">{profile.name}</span> 님의 사주
              </h2>
              <p className="text-muted-foreground">
                타고난 기운을 분석하여 당신의 운명을 읽어드립니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-card border border-white/5">
                <div className="text-sm text-muted-foreground mb-1">나의 대표 오행 (Main)</div>
                <div className="text-2xl font-bold text-primary">{profile.mainElement}</div>
              </div>
              <div className="p-4 rounded-lg bg-card border border-white/5">
                <div className="text-sm text-muted-foreground mb-1">필요한 기운 (Weakness)</div>
                <div className="text-2xl font-bold text-accent-foreground">{profile.weakness}</div>
              </div>
              <div className="p-4 rounded-lg bg-card border border-white/5">
                <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                  <Sparkles className="w-3 h-3" /> 행운의 색상
                </div>
                <div className="text-xl font-medium">{profile.luckyColor}</div>
              </div>
              <div className="p-4 rounded-lg bg-card border border-white/5">
                <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                  <Compass className="w-3 h-3" /> 행운의 방향
                </div>
                <div className="text-xl font-medium">{profile.luckyDirection}</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <ElementChart data={profile.elements} />
          </motion.div>
        </section>

        {/* Matches Section */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-3xl font-display text-primary">운명의 짝</h3>
            <p className="text-muted-foreground">
              당신의 부족한 기운을 채워줄 귀인들을 소개합니다.
            </p>
          </div>
          
          <MatchList matches={matches} />
        </section>
      </div>
    </div>
  );
}
