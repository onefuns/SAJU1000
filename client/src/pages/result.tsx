import { useLocation, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ElementChart } from "@/components/element-chart";
import { MatchList } from "@/components/match-list";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Compass, Sparkles, Loader2, Calendar, Copy, Share2, Check, Heart, Briefcase, Activity, Coins, Star, Clock, Ticket, UserPlus, TrendingUp, Users, BookOpen, Leaf, Sun, Wind, Snowflake, AlertTriangle } from "lucide-react";
import { useState } from "react";
import generatedImage from "@assets/generated_images/mystical_dark_oriental_background_with_constellation_patterns.png";
import { motion } from "framer-motion";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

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
                  {profile.zodiacInfo?.korean || profile.zodiac || "정보 없음"}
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

        {/* Personality Interpretation Section */}
        {profile.personality && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-personality-title">사주 해석</h3>
              <p className="text-muted-foreground">
                당신의 타고난 성격과 운명을 읽어드립니다
              </p>
            </div>
            
            <div className="p-6 rounded-xl bg-card/80 border border-white/10 space-y-6">
              <div className="text-center">
                <h4 className="text-2xl font-serif text-primary mb-4" data-testid="text-element-title">
                  {profile.personality.title}
                </h4>
                <p className="text-foreground/90 leading-relaxed" data-testid="text-personality-desc">
                  {profile.personality.personality}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="text-sm text-primary mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> 강점
                  </div>
                  <p className="text-foreground/80" data-testid="text-strengths">{profile.personality.strengths}</p>
                </div>
                <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                  <div className="text-sm text-orange-400 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> 도전
                  </div>
                  <p className="text-foreground/80" data-testid="text-challenges">{profile.personality.challenges}</p>
                </div>
              </div>
              
              <div className="p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-white/10">
                <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                  <Compass className="w-4 h-4" /> 조언
                </div>
                <p className="text-foreground/90" data-testid="text-advice">{profile.personality.advice}</p>
              </div>
            </div>
          </motion.section>
        )}

        {/* Four Pillars (사주팔자) Section */}
        {profile.fourPillars && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-four-pillars-title">
                <BookOpen className="inline w-8 h-8 mr-2" />
                사주팔자 (四柱八字)
              </h3>
              <p className="text-muted-foreground">
                년주, 월주, 일주, 시주로 구성된 당신의 사주명식
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-card/80 border border-white/10 text-center">
                <div className="text-xs text-muted-foreground mb-2">년주 (年柱)</div>
                <div className="text-2xl font-bold text-primary" data-testid="text-year-pillar">
                  {profile.fourPillars.year.stem.name}{profile.fourPillars.year.branch.name}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{profile.fourPillars.year.korean}</div>
              </div>
              <div className="p-4 rounded-lg bg-card/80 border border-white/10 text-center">
                <div className="text-xs text-muted-foreground mb-2">월주 (月柱)</div>
                <div className="text-2xl font-bold text-primary" data-testid="text-month-pillar">
                  {profile.fourPillars.month.stem.name}{profile.fourPillars.month.branch.name}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{profile.fourPillars.month.korean}</div>
              </div>
              <div className="p-4 rounded-lg bg-card/80 border border-primary/30 text-center">
                <div className="text-xs text-primary mb-2">일주 (日柱) ★</div>
                <div className="text-2xl font-bold text-primary" data-testid="text-day-pillar">
                  {profile.fourPillars.day.stem.name}{profile.fourPillars.day.branch.name}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{profile.fourPillars.day.korean}</div>
              </div>
              {profile.fourPillars.hour ? (
                <div className="p-4 rounded-lg bg-card/80 border border-white/10 text-center">
                  <div className="text-xs text-muted-foreground mb-2">시주 (時柱)</div>
                  <div className="text-2xl font-bold text-primary" data-testid="text-hour-pillar">
                    {profile.fourPillars.hour.stem.name}{profile.fourPillars.hour.branch.name}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{profile.fourPillars.hour.korean}</div>
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-card/40 border border-white/5 text-center">
                  <div className="text-xs text-muted-foreground mb-2">시주 (時柱)</div>
                  <div className="text-lg text-muted-foreground" data-testid="text-hour-pillar">정보 없음</div>
                </div>
              )}
            </div>
          </motion.section>
        )}

        {/* Ten Gods (십성) Section */}
        {profile.tenGods && profile.tenGods.length > 0 && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.33 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-ten-gods-title">
                <Star className="inline w-8 h-8 mr-2" />
                십성 (十星)
              </h3>
              <p className="text-muted-foreground">
                일간(日干)을 기준으로 본 각 천간의 관계
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {profile.tenGods.slice(0, 3).map((god: any, idx: number) => (
                <div key={idx} className="p-4 rounded-lg bg-card/80 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-primary">{god.name}</span>
                    <span className="text-sm text-muted-foreground">({god.korean})</span>
                  </div>
                  <p className="text-sm text-foreground/80">{god.description}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Clash and Harmony (충합) Section */}
        {profile.clashHarmony && profile.clashHarmony.length > 0 && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-clash-harmony-title">
                <Activity className="inline w-8 h-8 mr-2" />
                충합 (沖合)
              </h3>
              <p className="text-muted-foreground">
                지지(地支) 간의 충과 합 관계
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profile.clashHarmony.map((item: any, idx: number) => (
                <div key={idx} className={`p-4 rounded-lg border ${item.type === 'clash' ? 'bg-red-500/10 border-red-500/20' : 'bg-green-500/10 border-green-500/20'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {item.type === 'clash' ? (
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                    ) : (
                      <Heart className="w-5 h-5 text-green-400" />
                    )}
                    <span className={`font-bold ${item.type === 'clash' ? 'text-red-400' : 'text-green-400'}`}>
                      {item.korean}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/80">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Major Luck (대운) Section */}
        {profile.majorLuck && profile.majorLuck.length > 0 && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.345 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-major-luck-title">
                <TrendingUp className="inline w-8 h-8 mr-2" />
                대운 (大運)
              </h3>
              <p className="text-muted-foreground">
                10년 단위로 바뀌는 인생의 큰 흐름
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {profile.majorLuck.map((luck: any, idx: number) => {
                const elementColors: Record<string, string> = {
                  Wood: "text-green-400 border-green-500/30 bg-green-500/10",
                  Fire: "text-red-400 border-red-500/30 bg-red-500/10",
                  Earth: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10",
                  Metal: "text-gray-300 border-gray-500/30 bg-gray-500/10",
                  Water: "text-blue-400 border-blue-500/30 bg-blue-500/10"
                };
                const colorClass = elementColors[luck.element] || "text-primary border-white/10 bg-card/80";
                return (
                  <div key={idx} className={`p-3 rounded-lg border ${colorClass}`}>
                    <div className="text-xs text-muted-foreground mb-1">{luck.age}</div>
                    <div className="text-lg font-bold">{luck.stem}{luck.branch}</div>
                    <div className="text-xs mt-1">{luck.description}</div>
                  </div>
                );
              })}
            </div>
          </motion.section>
        )}

        {/* Past Life Archetype Section */}
        {profile.pastLife && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.348 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-past-life-title">
                <Sparkles className="inline w-8 h-8 mr-2" />
                전생 (前生)
              </h3>
              <p className="text-muted-foreground">
                사주팔자로 읽어낸 당신의 전생 이야기
              </p>
            </div>
            
            <div className="p-6 rounded-xl bg-gradient-to-br from-purple-900/30 via-indigo-900/20 to-blue-900/30 border border-purple-500/20 space-y-6">
              {/* Era and Title */}
              <div className="text-center p-4 rounded-lg bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-blue-500/20 border border-purple-500/30">
                <div className="text-sm text-purple-400 mb-2">[ {profile.pastLife.era} ]</div>
                <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400" data-testid="text-past-life-archetype">
                  {profile.pastLife.title}
                </div>
              </div>

              {/* Narrative */}
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="text-sm text-indigo-400 mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> 전생의 이야기
                </div>
                <p className="text-foreground/90 leading-relaxed text-base" data-testid="text-past-life-narrative">
                  {profile.pastLife.narrative}
                </p>
              </div>

              {/* Occupation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <div className="text-sm text-amber-400 mb-2 flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> 전생의 직업
                  </div>
                  <div className="font-bold text-amber-300 mb-1" data-testid="text-past-life-occupation">{profile.pastLife.occupation}</div>
                  <p className="text-foreground/70 text-sm">{profile.pastLife.occupationDetail}</p>
                </div>

                {/* Relationships */}
                <div className="p-4 rounded-lg bg-pink-500/10 border border-pink-500/20">
                  <div className="text-sm text-pink-400 mb-2 flex items-center gap-2">
                    <Users className="w-4 h-4" /> 전생의 인연
                  </div>
                  <p className="text-foreground/80" data-testid="text-past-life-relationships">{profile.pastLife.relationships}</p>
                </div>
              </div>

              {/* Karma Lesson */}
              <div className="p-4 rounded-lg bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20">
                <div className="text-sm text-orange-400 mb-2 flex items-center gap-2">
                  <Compass className="w-4 h-4" /> 업보의 가르침 (Karma)
                </div>
                <p className="text-foreground/90 italic" data-testid="text-past-life-karma">
                  "{profile.pastLife.karmaLesson}"
                </p>
              </div>

              {/* Current Life Connection */}
              <div className="p-4 rounded-lg bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/20">
                <div className="text-sm text-cyan-400 mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> 현생과의 연결
                </div>
                <p className="text-foreground/90" data-testid="text-past-life-connection">
                  {profile.pastLife.currentLifeConnection}
                </p>
              </div>
            </div>
          </motion.section>
        )}

        {/* Life Fortune Section */}
        {profile.lifeFortune && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-life-fortune-title">
                <TrendingUp className="inline w-8 h-8 mr-2" />
                인생총운
              </h3>
              <p className="text-muted-foreground">
                당신의 인생 전체 운세를 읽어드립니다
              </p>
            </div>
            
            <div className="p-6 rounded-xl bg-card/80 border border-white/10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="text-sm text-blue-400 mb-2 flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> 직업/사업운
                  </div>
                  <p className="text-foreground/80" data-testid="text-life-career">{profile.lifeFortune.career}</p>
                </div>
                <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="text-sm text-yellow-400 mb-2 flex items-center gap-2">
                    <Coins className="w-4 h-4" /> 재물운
                  </div>
                  <p className="text-foreground/80" data-testid="text-life-wealth">{profile.lifeFortune.wealth}</p>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div className="text-sm text-green-400 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> 건강운
                  </div>
                  <p className="text-foreground/80" data-testid="text-life-health">{profile.lifeFortune.health}</p>
                </div>
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <div className="text-sm text-purple-400 mb-2 flex items-center gap-2">
                    <Users className="w-4 h-4" /> 대인관계
                  </div>
                  <p className="text-foreground/80" data-testid="text-life-relationships">{profile.lifeFortune.relationships}</p>
                </div>
              </div>
              
              <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-white/10">
                <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> 행운의 시기
                </div>
                <p className="text-foreground/90 font-medium" data-testid="text-lucky-years">{profile.lifeFortune.luckyYears}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-white/10">
                <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                  <Compass className="w-4 h-4" /> 인생 조언
                </div>
                <p className="text-foreground/90" data-testid="text-life-advice">{profile.lifeFortune.advice}</p>
              </div>
            </div>
          </motion.section>
        )}

        {/* Marriage Fortune Section */}
        {profile.marriageFortune && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-marriage-fortune-title">
                <Heart className="inline w-8 h-8 mr-2" />
                결혼수
              </h3>
              <p className="text-muted-foreground">
                당신의 결혼 운세와 배우자 인연을 읽어드립니다
              </p>
            </div>
            
            <div className="p-6 rounded-xl bg-card/80 border border-white/10 space-y-6">
              <div className="text-center p-4 rounded-lg bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-500/20">
                <div className="text-sm text-muted-foreground mb-2">결혼 운세 점수</div>
                <div className="text-4xl font-bold text-pink-400" data-testid="text-marriage-score">
                  {profile.marriageFortune.marriageScore}점
                </div>
                <div className="mt-3 w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-1000"
                    style={{ width: `${profile.marriageFortune.marriageScore}%` }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-pink-500/10 border border-pink-500/20">
                  <div className="text-sm text-pink-400 mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> 결혼 시기
                  </div>
                  <p className="text-foreground/80" data-testid="text-marriage-timing">{profile.marriageFortune.timing}</p>
                </div>
                <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
                  <div className="text-sm text-rose-400 mb-2 flex items-center gap-2">
                    <Heart className="w-4 h-4" /> 배우자 인연
                  </div>
                  <p className="text-foreground/80" data-testid="text-marriage-spouse">{profile.marriageFortune.spouse}</p>
                </div>
              </div>
              
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <div className="text-sm text-purple-400 mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4" /> 부부 궁합
                </div>
                <p className="text-foreground/80" data-testid="text-marriage-compatibility">{profile.marriageFortune.compatibility}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                <div className="text-sm text-amber-400 mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> 결혼 운이 좋은 해
                </div>
                <p className="text-foreground/90 font-medium" data-testid="text-lucky-marriage-years">{profile.marriageFortune.luckyMarriageYearsText}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-white/10">
                <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                  <Compass className="w-4 h-4" /> 결혼 조언
                </div>
                <p className="text-foreground/90" data-testid="text-marriage-advice">{profile.marriageFortune.advice}</p>
              </div>
            </div>
          </motion.section>
        )}

        {/* 2026 Tojong Bigyeol Section */}
        {profile.tojongBigyeol2026 && (
          <motion.section 
            id="section-2026"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-tojong-title">
                <BookOpen className="inline w-8 h-8 mr-2" />
                2026년 토종비결
              </h3>
              <p className="text-muted-foreground">
                병오년(丙午年) 말띠 해 | 2026년 나이: {profile.tojongBigyeol2026.koreanAge2026}세
              </p>
            </div>
            
            <div className="p-6 rounded-xl bg-card/80 border border-white/10 space-y-6">
              {/* Year Overview */}
              <div className="text-center p-4 rounded-lg bg-gradient-to-r from-red-500/20 via-orange-500/20 to-yellow-500/20 border border-orange-500/20">
                <div className="text-sm text-orange-400 mb-2 flex items-center gap-2 justify-center">
                  <Sun className="w-4 h-4" /> 2026년 총운
                </div>
                <p className="text-foreground/90 leading-relaxed" data-testid="text-tojong-overview">
                  {profile.tojongBigyeol2026.yearOverview}
                </p>
              </div>

              {/* Seasonal Fortunes */}
              <div className="space-y-3">
                <h4 className="text-lg font-medium text-primary text-center">계절별 운세</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <div className="text-sm text-green-400 mb-2 flex items-center gap-2">
                      <Leaf className="w-4 h-4" /> 봄 (1~3월)
                    </div>
                    <p className="text-foreground/80 text-sm" data-testid="text-tojong-spring">{profile.tojongBigyeol2026.seasons.spring}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                    <div className="text-sm text-red-400 mb-2 flex items-center gap-2">
                      <Sun className="w-4 h-4" /> 여름 (4~6월)
                    </div>
                    <p className="text-foreground/80 text-sm" data-testid="text-tojong-summer">{profile.tojongBigyeol2026.seasons.summer}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <div className="text-sm text-amber-400 mb-2 flex items-center gap-2">
                      <Wind className="w-4 h-4" /> 가을 (7~9월)
                    </div>
                    <p className="text-foreground/80 text-sm" data-testid="text-tojong-autumn">{profile.tojongBigyeol2026.seasons.autumn}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <div className="text-sm text-blue-400 mb-2 flex items-center gap-2">
                      <Snowflake className="w-4 h-4" /> 겨울 (10~12월)
                    </div>
                    <p className="text-foreground/80 text-sm" data-testid="text-tojong-winter">{profile.tojongBigyeol2026.seasons.winter}</p>
                  </div>
                </div>
              </div>

              {/* Category Fortunes */}
              <div className="space-y-3">
                <h4 className="text-lg font-medium text-primary text-center">분야별 운세</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                    <div className="text-sm text-yellow-400 mb-2 flex items-center gap-2">
                      <Coins className="w-4 h-4" /> 재물운
                    </div>
                    <p className="text-foreground/80 text-sm" data-testid="text-tojong-wealth">{profile.tojongBigyeol2026.categories.wealth}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <div className="text-sm text-blue-400 mb-2 flex items-center gap-2">
                      <Briefcase className="w-4 h-4" /> 직업/사업운
                    </div>
                    <p className="text-foreground/80 text-sm" data-testid="text-tojong-career">{profile.tojongBigyeol2026.categories.career}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <div className="text-sm text-green-400 mb-2 flex items-center gap-2">
                      <Activity className="w-4 h-4" /> 건강운
                    </div>
                    <p className="text-foreground/80 text-sm" data-testid="text-tojong-health">{profile.tojongBigyeol2026.categories.health}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-pink-500/10 border border-pink-500/20">
                    <div className="text-sm text-pink-400 mb-2 flex items-center gap-2">
                      <Heart className="w-4 h-4" /> 연애운
                    </div>
                    <p className="text-foreground/80 text-sm" data-testid="text-tojong-love">{profile.tojongBigyeol2026.categories.love}</p>
                  </div>
                </div>
              </div>

              {/* Caution and Lucky Months */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <div className="text-sm text-red-400 mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> 주의사항
                  </div>
                  <p className="text-foreground/80 text-sm" data-testid="text-tojong-caution">{profile.tojongBigyeol2026.caution}</p>
                </div>
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <div className="text-sm text-purple-400 mb-2 flex items-center gap-2">
                    <Star className="w-4 h-4" /> 행운의 달
                  </div>
                  <p className="text-foreground/80 text-sm" data-testid="text-tojong-lucky-months">{profile.tojongBigyeol2026.luckyMonths}</p>
                </div>
              </div>

              {/* Year Advice */}
              <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-white/10">
                <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                  <Compass className="w-4 h-4" /> 2026년 조언
                </div>
                <p className="text-foreground/90 font-medium" data-testid="text-tojong-advice">{profile.tojongBigyeol2026.advice}</p>
              </div>
            </div>
          </motion.section>
        )}

        {/* Daily Fortune Section */}
        {profile.dailyFortune && (
          <motion.section 
            id="section-daily"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-daily-fortune-title">오늘의 운세</h3>
              <p className="text-muted-foreground">
                {new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            
            <div className="p-6 rounded-xl bg-card/80 border border-white/10 space-y-6">
              <div className="text-center p-4 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20 border border-white/10">
                <p className="text-lg text-foreground/90" data-testid="text-overall-fortune">
                  {profile.dailyFortune.overall}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-pink-500/10 border border-pink-500/20">
                  <div className="text-sm text-pink-400 mb-2 flex items-center gap-2">
                    <Heart className="w-4 h-4" /> 연애운
                  </div>
                  <p className="text-foreground/80" data-testid="text-love-fortune">{profile.dailyFortune.love}</p>
                </div>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="text-sm text-blue-400 mb-2 flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> 직장운
                  </div>
                  <p className="text-foreground/80" data-testid="text-career-fortune">{profile.dailyFortune.career}</p>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div className="text-sm text-green-400 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> 건강운
                  </div>
                  <p className="text-foreground/80" data-testid="text-health-fortune">{profile.dailyFortune.health}</p>
                </div>
                <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="text-sm text-yellow-400 mb-2 flex items-center gap-2">
                    <Coins className="w-4 h-4" /> 재물운
                  </div>
                  <p className="text-foreground/80" data-testid="text-wealth-fortune">{profile.dailyFortune.wealth}</p>
                </div>
              </div>
              
              <div className="flex justify-center gap-8 pt-4 border-t border-white/10">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2 justify-center">
                    <Star className="w-4 h-4" /> 행운의 숫자
                  </div>
                  <div className="text-3xl font-bold text-primary" data-testid="text-lucky-number">
                    {profile.dailyFortune.luckyNumber}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2 justify-center">
                    <Clock className="w-4 h-4" /> 행운의 시간
                  </div>
                  <div className="text-xl font-bold text-accent-foreground" data-testid="text-lucky-time">
                    {profile.dailyFortune.luckyTime}
                  </div>
                </div>
              </div>
              
              {/* Lotto 645 Recommendation */}
              {profile.lottoNumbers && (
                <div className="pt-4 border-t border-white/10">
                  <div className="text-center mb-4">
                    <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2 justify-center">
                      <Ticket className="w-4 h-4" /> 오늘의 행운의 로또 645 추천 번호
                    </div>
                    <p className="text-xs text-muted-foreground">
                      행운의 숫자가 포함되었습니다
                    </p>
                  </div>
                  <div className="flex justify-center gap-2 flex-wrap" data-testid="lotto-numbers">
                    {profile.lottoNumbers.map((num: number, idx: number) => {
                      const luckyDigit = profile.dailyFortune.luckyNumber.toString();
                      const containsLucky = num.toString().includes(luckyDigit);
                      return (
                        <div 
                          key={idx}
                          className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                            containsLucky
                              ? 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2 ring-offset-background'
                              : 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 text-amber-400'
                          }`}
                          data-testid={`lotto-number-${idx}`}
                        >
                          {num}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.section>
        )}

        {/* Zodiac Animal Fortune Section (띠별운세) */}
        {profile.zodiacAnimalFortune && (
          <motion.section
            id="section-zodiac-animal"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-zodiac-animal-title">
                오늘의 띠별운세
              </h3>
              <p className="text-muted-foreground">
                {profile.zodiacAnimalFortune.korean} · {new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="p-6 rounded-xl bg-card/80 border border-white/10 space-y-6">
              <div className="text-center p-4 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/20">
                <div className="text-4xl mb-2">
                  {profile.zodiacAnimalFortune.zodiac === "rat" ? "🐭" :
                   profile.zodiacAnimalFortune.zodiac === "ox" ? "🐮" :
                   profile.zodiacAnimalFortune.zodiac === "tiger" ? "🐯" :
                   profile.zodiacAnimalFortune.zodiac === "rabbit" ? "🐰" :
                   profile.zodiacAnimalFortune.zodiac === "dragon" ? "🐲" :
                   profile.zodiacAnimalFortune.zodiac === "snake" ? "🐍" :
                   profile.zodiacAnimalFortune.zodiac === "horse" ? "🐴" :
                   profile.zodiacAnimalFortune.zodiac === "sheep" ? "🐑" :
                   profile.zodiacAnimalFortune.zodiac === "monkey" ? "🐒" :
                   profile.zodiacAnimalFortune.zodiac === "rooster" ? "🐓" :
                   profile.zodiacAnimalFortune.zodiac === "dog" ? "🐕" : "🐷"}
                </div>
                <p className="text-foreground/90 leading-relaxed" data-testid="text-zodiac-animal-overall">
                  {profile.zodiacAnimalFortune.overall}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-pink-500/10 border border-pink-500/20">
                  <div className="text-sm text-pink-400 mb-2 flex items-center gap-2">
                    <Heart className="w-4 h-4" /> 연애운
                  </div>
                  <p className="text-foreground/80" data-testid="text-zodiac-animal-love">{profile.zodiacAnimalFortune.love}</p>
                </div>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="text-sm text-blue-400 mb-2 flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> 직장운
                  </div>
                  <p className="text-foreground/80" data-testid="text-zodiac-animal-career">{profile.zodiacAnimalFortune.career}</p>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div className="text-sm text-green-400 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> 건강운
                  </div>
                  <p className="text-foreground/80" data-testid="text-zodiac-animal-health">{profile.zodiacAnimalFortune.health}</p>
                </div>
                <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="text-sm text-yellow-400 mb-2 flex items-center gap-2">
                    <Coins className="w-4 h-4" /> 재물운
                  </div>
                  <p className="text-foreground/80" data-testid="text-zodiac-animal-wealth">{profile.zodiacAnimalFortune.wealth}</p>
                </div>
              </div>
              <div className="flex justify-center gap-8 pt-4 border-t border-white/10">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">행운의 숫자</div>
                  <div className="text-3xl font-bold text-primary">{profile.zodiacAnimalFortune.luckyNumber}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">행운의 색상</div>
                  <div className="text-xl font-bold text-amber-400">{profile.zodiacAnimalFortune.luckyColor}</div>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Star Sign Fortune Section (별자리운세) */}
        {profile.starSignFortune && (
          <motion.section
            id="section-star-sign"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-star-sign-title">
                오늘의 별자리운세
              </h3>
              <p className="text-muted-foreground">
                {profile.starSignFortune.symbol} {profile.starSignFortune.korean} ({profile.starSignFortune.dateRange}) · {new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="p-6 rounded-xl bg-card/80 border border-white/10 space-y-6">
              <div className="text-center p-4 rounded-lg bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/20">
                <div className="text-5xl mb-2">{profile.starSignFortune.symbol}</div>
                <p className="text-foreground/90 leading-relaxed" data-testid="text-star-sign-overall">
                  {profile.starSignFortune.overall}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-pink-500/10 border border-pink-500/20">
                  <div className="text-sm text-pink-400 mb-2 flex items-center gap-2">
                    <Heart className="w-4 h-4" /> 연애운
                  </div>
                  <p className="text-foreground/80" data-testid="text-star-sign-love">{profile.starSignFortune.love}</p>
                </div>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="text-sm text-blue-400 mb-2 flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> 직장운
                  </div>
                  <p className="text-foreground/80" data-testid="text-star-sign-career">{profile.starSignFortune.career}</p>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div className="text-sm text-green-400 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> 건강운
                  </div>
                  <p className="text-foreground/80" data-testid="text-star-sign-health">{profile.starSignFortune.health}</p>
                </div>
                <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="text-sm text-yellow-400 mb-2 flex items-center gap-2">
                    <Coins className="w-4 h-4" /> 재물운
                  </div>
                  <p className="text-foreground/80" data-testid="text-star-sign-wealth">{profile.starSignFortune.wealth}</p>
                </div>
              </div>
              <div className="flex justify-center gap-8 pt-4 border-t border-white/10">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">행운의 숫자</div>
                  <div className="text-3xl font-bold text-primary">{profile.starSignFortune.luckyNumber}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">행운의 색상</div>
                  <div className="text-xl font-bold text-indigo-400">{profile.starSignFortune.luckyColor}</div>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Coupang Circulator Banner */}
        <a 
          href="https://link.coupang.com/a/eplt9s" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block rounded-lg overflow-hidden hover:opacity-90 transition-opacity max-w-2xl mx-auto"
          data-testid="link-coupang-circulator"
        >
          <img 
            src="/coupang-circulator.png" 
            alt="쿠팡 서큘레이터 최저가 모음" 
            className="w-full rounded-lg"
          />
        </a>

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
            
            <div className="pt-6 border-t border-white/10 mt-6 space-y-4">
              <div>
                <Button 
                  onClick={() => window.location.href = "/"}
                  className="gap-2 bg-primary hover:bg-primary/90"
                  data-testid="button-my-saju"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>나도 사주보기</span>
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  나의 사주와 운세를 알아보세요
                </p>
              </div>
              <div>
                <Button 
                  onClick={() => window.open("http://mysoop.net", "_blank")}
                  variant="outline"
                  className="gap-2 border-pink-500/30 text-pink-400 hover:bg-pink-500/10"
                  data-testid="button-anonymous-chat"
                >
                  <Heart className="w-4 h-4" />
                  <span>사주천 익명채팅</span>
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  익명으로 대화를 나눠보세요
                </p>
              </div>
              <div className="pt-4 mt-4 text-center">
                <p className="text-xs text-muted-foreground mb-2">협찬</p>
                <div className="flex justify-center gap-4">
                  <a 
                    href="https://www.instagram.com/aaaangd" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-pink-400 hover:text-pink-300 underline"
                    data-testid="link-sponsor-angd"
                  >
                    더 앙드
                  </a>
                  <a 
                    href="https://www.instagram.com/lalabin_hannam" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-pink-400 hover:text-pink-300 underline"
                    data-testid="link-sponsor-lalabin"
                  >
                    라라빈 한남
                  </a>
                </div>
              </div>
              <div className="pt-6 border-t border-white/10 mt-6 text-center text-xs text-muted-foreground space-y-2">
                <p>사주천은 정식 서비스가 아닙니다. 재미로 만들어진 MVP모델이라 친구들과 편하게 즐기세요</p>
                <p>Developer: HAINNO<br />E-mail: onios888@gmail.com</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Coupang Christmas Banner */}
        <motion.section 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95 }}
          className="pt-8"
        >
          <a 
            href="https://link.coupang.com/a/eplt9s" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block rounded-lg overflow-hidden hover:opacity-90 transition-opacity"
            data-testid="link-coupang-circulator-2"
          >
            <img 
              src="/coupang-circulator.png" 
              alt="쿠팡 서큘레이터 최저가 모음" 
              className="w-full rounded-lg"
            />
          </a>
        </motion.section>

      </div>

      {/* Sticky Bottom Fortune Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-white/10 shadow-lg">
        <div className="max-w-6xl mx-auto px-2 py-2 flex items-center justify-around gap-1">
          <button
            onClick={() => scrollToSection("section-daily")}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg hover:bg-primary/10 transition-colors text-xs text-muted-foreground hover:text-primary"
            data-testid="nav-daily-fortune"
          >
            <Sun className="w-5 h-5" />
            <span>오늘운세</span>
          </button>
          <button
            onClick={() => scrollToSection("section-zodiac-animal")}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg hover:bg-amber-500/10 transition-colors text-xs text-muted-foreground hover:text-amber-400"
            data-testid="nav-zodiac-animal"
          >
            <span className="text-lg leading-none">🐉</span>
            <span>띠별운세</span>
          </button>
          <button
            onClick={() => scrollToSection("section-star-sign")}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg hover:bg-indigo-500/10 transition-colors text-xs text-muted-foreground hover:text-indigo-400"
            data-testid="nav-star-sign"
          >
            <Star className="w-5 h-5" />
            <span>별자리운세</span>
          </button>
          <button
            onClick={() => scrollToSection("section-2026")}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg hover:bg-orange-500/10 transition-colors text-xs text-muted-foreground hover:text-orange-400"
            data-testid="nav-2026"
          >
            <Calendar className="w-5 h-5" />
            <span>올해운세</span>
          </button>
          <button
            onClick={() => window.location.href = "/"}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg hover:bg-pink-500/10 transition-colors text-xs text-muted-foreground hover:text-pink-400"
            data-testid="nav-new-saju"
          >
            <UserPlus className="w-5 h-5" />
            <span>사주보기</span>
          </button>
        </div>
      </div>
    </div>
  );
}
