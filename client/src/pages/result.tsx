import { useLocation, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ElementChart } from "@/components/element-chart";
import { MatchList } from "@/components/match-list";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Compass, Sparkles, Loader2, Calendar, Copy, Share2, Check, Heart, Briefcase, Activity, Coins, Star, Clock, Ticket, UserPlus, TrendingUp, Users, BookOpen, Sun, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import generatedImage from "@assets/generated_images/mystical_dark_oriental_background_with_constellation_patterns.webp";
import { motion } from "framer-motion";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionDivider() {
  return <div className="border-t border-white/5 my-2" />;
}

function AnnualReportSection({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h4 className="text-xl font-semibold text-primary flex items-center gap-2">
        {icon}
        {title}
      </h4>
      <div className="text-foreground/85 leading-relaxed text-[15px] whitespace-pre-line">
        {children}
      </div>
    </div>
  );
}

export default function Result() {
  const [, params] = useRoute("/result/:id");
  const profileId = params?.id;
  const [copied, setCopied] = useState(false);
  const [showAllMonths, setShowAllMonths] = useState(false);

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

  const report = profile.annualReport2026;
  const visibleMonths = showAllMonths ? report?.monthly : report?.monthly?.slice(0, 4);

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col p-4 md:p-8">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30 fixed"
        style={{ backgroundImage: `url(${generatedImage})` }}
      />
      <div className="absolute inset-0 z-0 bg-background/90 fixed" />

      <div className="relative z-10 w-full max-w-6xl mx-auto space-y-12 pb-24">
        <header className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => window.location.href = "/"} className="text-muted-foreground hover:text-primary" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" /> 다시 분석하기
          </Button>
          <h1 className="text-2xl font-display text-primary" data-testid="text-title">운명 분석 결과</h1>
        </header>

        {/* ─── 사용자 기본 정보 ─────────────────────────────────────────── */}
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

        {/* ─── 만세력 (사주팔자) ────────────────────────────────────────── */}
        {profile.fourPillars && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-four-pillars-title">
                <BookOpen className="inline w-8 h-8 mr-2" />
                만세력 (四柱八字)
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

        {/* ─── 2026 신년운세 리포트 ─────────────────────────────────────── */}
        {report && (
          <motion.section
            id="section-annual-report"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-display text-primary" data-testid="text-annual-report-title">
                <TrendingUp className="inline w-8 h-8 mr-2" />
                2026년 신년 운세 리포트
              </h3>
              <p className="text-muted-foreground">
                병오년(丙午年) · {profile.name}님의 사주명식을 바탕으로 분석한 2026년 전체 운세
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-b from-card/90 to-card/70 border border-white/10 overflow-hidden">
              {/* 올해 핵심 키워드 */}
              <div className="p-6 border-b border-white/10 bg-gradient-to-r from-primary/10 to-amber-500/10">
                <div className="text-sm text-primary mb-3 font-semibold tracking-wider">올해 핵심 키워드</div>
                <div className="flex flex-wrap gap-2" data-testid="annual-report-keywords">
                  {report.keywords.map((kw: string, i: number) => (
                    <span key={i} className="px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary font-semibold text-sm">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* 총론 */}
              <div className="p-6 space-y-8">
                <AnnualReportSection title="올해 운세 총론" icon={<Sparkles className="w-5 h-5" />}>
                  <span data-testid="annual-report-overview">{report.overview}</span>
                </AnnualReportSection>

                <SectionDivider />

                {/* 상반기/하반기 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20 space-y-2">
                    <h4 className="text-lg font-semibold text-amber-400 flex items-center gap-2">
                      <Sun className="w-4 h-4" /> 상반기 흐름 (1~6월)
                    </h4>
                    <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-first-half">
                      {report.firstHalf}
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-gradient-to-br from-indigo-500/10 to-blue-500/5 border border-indigo-500/20 space-y-2">
                    <h4 className="text-lg font-semibold text-indigo-400 flex items-center gap-2">
                      <Star className="w-4 h-4" /> 하반기 흐름 (7~12월)
                    </h4>
                    <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-second-half">
                      {report.secondHalf}
                    </p>
                  </div>
                </div>

                <SectionDivider />

                {/* 분야별 운세 */}
                <div className="space-y-2">
                  <h4 className="text-xl font-semibold text-primary text-center mb-6">분야별 상세 운세</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-5 rounded-xl bg-blue-500/10 border border-blue-500/20 space-y-2">
                      <div className="flex items-center gap-2 text-blue-400 font-semibold">
                        <Briefcase className="w-4 h-4" /> 일 · 직업운
                      </div>
                      <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-career">
                        {report.career}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-yellow-500/10 border border-yellow-500/20 space-y-2">
                      <div className="flex items-center gap-2 text-yellow-400 font-semibold">
                        <Coins className="w-4 h-4" /> 재물운
                      </div>
                      <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-wealth">
                        {report.wealth}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-pink-500/10 border border-pink-500/20 space-y-2">
                      <div className="flex items-center gap-2 text-pink-400 font-semibold">
                        <Heart className="w-4 h-4" /> 연애 · 결혼운
                      </div>
                      <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-love">
                        {report.love}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-green-500/10 border border-green-500/20 space-y-2">
                      <div className="flex items-center gap-2 text-green-400 font-semibold">
                        <Users className="w-4 h-4" /> 인간관계운
                      </div>
                      <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-relationships">
                        {report.relationships}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                        <Activity className="w-4 h-4" /> 건강운
                      </div>
                      <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-health">
                        {report.health}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-2">
                      <div className="flex items-center gap-2 text-purple-400 font-semibold">
                        <Compass className="w-4 h-4" /> 이동 · 변화운
                      </div>
                      <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-travel">
                        {report.travel}
                      </p>
                    </div>
                  </div>
                </div>

                <SectionDivider />

                {/* 월별 흐름 */}
                {report.monthly && (
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-primary text-center">월별 흐름 요약</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {visibleMonths.map((m: { month: string; fortune: string }, idx: number) => (
                        <div key={idx} className="flex gap-3 p-3 rounded-lg bg-white/5 border border-white/8">
                          <div className="shrink-0 w-12 text-center">
                            <span className="text-xs font-bold text-primary leading-tight block">
                              {m.month.split(" ")[0]}
                            </span>
                            <span className="text-xs text-muted-foreground leading-tight block">
                              {m.month.split(" ")[1] || ""}
                            </span>
                          </div>
                          <p className="text-sm text-foreground/80 leading-relaxed">{m.fortune}</p>
                        </div>
                      ))}
                    </div>
                    {report.monthly.length > 4 && (
                      <div className="text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowAllMonths(!showAllMonths)}
                          className="text-primary hover:text-primary/80 gap-1"
                          data-testid="button-toggle-months"
                        >
                          {showAllMonths ? (
                            <><ChevronUp className="w-4 h-4" /> 접기</>
                          ) : (
                            <><ChevronDown className="w-4 h-4" /> 전체 월별 보기 ({report.monthly.length - 4}개 더)</>
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                <SectionDivider />

                {/* 조심 / 행운 기간 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-5 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
                    <div className="flex items-center gap-2 text-red-400 font-semibold">
                      ⚠ 조심해야 할 시기
                    </div>
                    <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-caution">
                      {report.cautiousPeriod}
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                    <div className="flex items-center gap-2 text-amber-400 font-semibold">
                      ✨ 잘 풀리는 시기
                    </div>
                    <p className="text-foreground/85 leading-relaxed text-sm" data-testid="annual-report-lucky-period">
                      {report.luckyPeriod}
                    </p>
                  </div>
                </div>

                <SectionDivider />

                {/* 행동 조언 */}
                <AnnualReportSection title="올해를 잘 보내는 행동 조언" icon={<Sparkles className="w-5 h-5" />}>
                  <span data-testid="annual-report-action-advice">{report.actionAdvice}</span>
                </AnnualReportSection>

                <SectionDivider />

                {/* 한 줄 총정리 */}
                <div className="p-5 rounded-xl bg-gradient-to-r from-primary/20 via-amber-500/10 to-primary/20 border border-primary/30 text-center space-y-2">
                  <div className="text-sm text-primary font-semibold tracking-wider">올해의 한 줄 요약</div>
                  <p className="text-lg font-bold text-foreground leading-relaxed" data-testid="annual-report-summary">
                    "{report.summary}"
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* ─── 오늘의 운세 ────────────────────────────────────────────────── */}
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
              
              {/* Lotto 645 */}
              {profile.lottoNumbers && (
                <div className="pt-4 border-t border-white/10">
                  <div className="text-center mb-4">
                    <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2 justify-center">
                      <Ticket className="w-4 h-4" /> 오늘의 행운의 로또 645 추천 번호
                    </div>
                    <p className="text-xs text-muted-foreground">행운의 숫자가 포함되었습니다</p>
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

        {/* ─── 띠별운세 ───────────────────────────────────────────────────── */}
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

        {/* ─── 별자리운세 ─────────────────────────────────────────────────── */}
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

        {/* ─── 쿠팡 배너 1 ────────────────────────────────────────────────── */}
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

        {/* ─── 궁합 ──────────────────────────────────────────────────────── */}
        <section id="section-matches" className="space-y-8">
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

        {/* ─── 공유 ──────────────────────────────────────────────────────── */}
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
                  onClick={() => window.open("https://open.kakao.com/o/gZugdEqi", "_blank")}
                  variant="outline"
                  className="gap-2 border-yellow-400/50 bg-yellow-400/10 text-yellow-300 hover:bg-yellow-400/20"
                  data-testid="button-kakao-openchat"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3C6.477 3 2 6.477 2 10.5c0 2.611 1.567 4.908 3.938 6.32-.17.618-.638 2.27-.731 2.621-.112.418.154.412.324.3.133-.09 2.11-1.43 2.966-2.01.484.068.98.104 1.503.104 5.523 0 10-3.477 10-7.5S17.523 3 12 3z"/>
                  </svg>
                  <span>사주천 오픈채팅방</span>
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  카카오 오픈채팅에서 함께 이야기해요 · 참여코드: <span className="text-yellow-300 font-medium">saju1000</span>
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
                <p>사주천은 무료 사주 서비스 입니다. 친구들과 편하게 즐기세요.</p>
                <p>Developer: HAINNO<br />E-mail: onios888@gmail.com</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ─── 쿠팡 배너 2 ────────────────────────────────────────────────── */}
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

      {/* ─── 스티키 하단 네비게이션 ─────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-white/10 shadow-lg">
        <div className="max-w-6xl mx-auto px-2 py-2 flex items-center justify-around gap-1">
          <button
            onClick={() => scrollToSection("section-annual-report")}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg hover:bg-primary/10 transition-colors text-xs text-muted-foreground hover:text-primary"
            data-testid="nav-annual-report"
          >
            <TrendingUp className="w-5 h-5" />
            <span>신년리포트</span>
          </button>
          <button
            onClick={() => scrollToSection("section-daily")}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg hover:bg-amber-500/10 transition-colors text-xs text-muted-foreground hover:text-amber-400"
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
            onClick={() => scrollToSection("section-matches")}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg hover:bg-pink-500/10 transition-colors text-xs text-muted-foreground hover:text-pink-400"
            data-testid="nav-matches"
          >
            <Heart className="w-5 h-5" />
            <span>궁합</span>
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
