import { useLocation, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ElementChart } from "@/components/element-chart";
import { MatchList } from "@/components/match-list";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Compass, Sparkles, Loader2, Calendar, Copy, Share2, Check } from "lucide-react";
import { useState } from "react";
import generatedImage from "@assets/generated_images/mystical_dark_oriental_background_with_constellation_patterns.png";
import { motion } from "framer-motion";

export default function Result() {
  const [, params] = useRoute("/result/:id");
  const profileId = params?.id;
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = window.location.href;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const { data: profile, isLoading: profileLoading, error: profileError } = useQuery({
    queryKey: ["profile", profileId],
    queryFn: async () => {
      const response = await fetch(`/api/profiles/${profileId}`);
      if (!response.ok) throw new Error("Failed to fetch profile");
      return response.json();
    },
    enabled: !!profileId,
  });

  const { data: matches = [], isLoading: matchesLoading } = useQuery({
    queryKey: ["matches", profileId],
    queryFn: async () => {
      const response = await fetch(`/api/profiles/${profileId}/matches`);
      if (!response.ok) throw new Error("Failed to fetch matches");
      return response.json();
    },
    enabled: !!profileId,
  });

  if (!profileId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">프로필을 찾을 수 없습니다.</p>
      </div>
    );
  }

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (profileError || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <p className="text-muted-foreground">프로필을 불러오는 데 실패했습니다.</p>
        <Button onClick={() => window.location.href = "/"}>처음으로 돌아가기</Button>
      </div>
    );
  }

  const elementData = {
    wood: profile.wood,
    fire: profile.fire,
    earth: profile.earth,
    metal: profile.metal,
    water: profile.water,
  };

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
          <Button variant="ghost" onClick={() => window.location.href = "/"} className="text-muted-foreground hover:text-primary" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" /> 다시 분석하기
          </Button>
          <h1 className="text-2xl font-display text-primary" data-testid="text-title">운명 분석 결과</h1>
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
                <span className="text-primary" data-testid="text-name">{profile.name}</span> 님의 사주
              </h2>
              <p className="text-muted-foreground">
                타고난 기운을 분석하여 당신의 운명을 읽어드립니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-card border border-white/5">
                <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                  <Calendar className="w-3 h-3" /> 띠 (Zodiac)
                </div>
                <div className="text-2xl font-bold text-primary" data-testid="text-zodiac">
                  {profile.zodiac?.korean || "정보 없음"}
                </div>
              </div>
              <div className="p-4 rounded-lg bg-card border border-white/5">
                <div className="text-sm text-muted-foreground mb-1">나의 대표 오행 (Main)</div>
                <div className="text-2xl font-bold text-primary" data-testid="text-mainElement">{profile.mainElement}</div>
              </div>
              <div className="p-4 rounded-lg bg-card border border-white/5">
                <div className="text-sm text-muted-foreground mb-1">필요한 기운 (Weakness)</div>
                <div className="text-2xl font-bold text-accent-foreground" data-testid="text-weakness">{profile.weakness}</div>
              </div>
              <div className="p-4 rounded-lg bg-card border border-white/5">
                <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                  <Sparkles className="w-3 h-3" /> 행운의 색상
                </div>
                <div className="text-xl font-medium" data-testid="text-luckyColor">{profile.luckyColor}</div>
              </div>
              <div className="p-4 rounded-lg bg-card border border-white/5">
                <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                  <Compass className="w-3 h-3" /> 행운의 방향
                </div>
                <div className="text-xl font-medium" data-testid="text-luckyDirection">{profile.luckyDirection}</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <ElementChart data={elementData} />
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
          
          {matchesLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <MatchList matches={matches} />
          )}
        </section>

        {/* Share Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="pt-8 border-t border-white/10"
        >
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Share2 className="w-4 h-4" />
              <span className="text-sm">결과 공유하기</span>
            </div>
            <Button 
              variant="outline" 
              onClick={handleCopyUrl}
              className="gap-2 bg-card/50 hover:bg-primary/10 border-white/10 hover:border-primary/30"
              data-testid="button-copy-url"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-green-500">복사 완료!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>URL 복사하여 공유</span>
                </>
              )}
            </Button>
            <p className="text-xs text-muted-foreground">
              링크를 복사하여 카카오톡, 인스타그램, 문자 등으로 공유하세요
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
