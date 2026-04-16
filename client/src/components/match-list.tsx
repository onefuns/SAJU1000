import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Heart, Briefcase, Users, Star, User, Compass, Sparkles, Calendar, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface ZodiacInfo {
  animal: string;
  korean: string;
  hanja: string;
}

interface MatchProfile {
  id: string;
  name: string;
  gender: string;
  birthDate: string;
  birthTime: string;
  age: number;
  zodiac: ZodiacInfo;
  compatibility: number;
  compatibilityReasons?: string[];
  relationType: "Romance" | "Business" | "Friendship";
  mainElement: string;
  weakness: string;
  luckyColor: string;
  luckyDirection: string;
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
  description: string;
}

interface CategorizedMatches {
  romance: MatchProfile[];
  friendship: MatchProfile[];
  business: MatchProfile[];
  all: MatchProfile[];
}

interface MatchListProps {
  matches: CategorizedMatches | MatchProfile[];
}

const genderLabels: Record<string, string> = {
  male: "남성",
  female: "여성",
};

const elementLabels: Record<string, string> = {
  Wood: "목 (木)",
  Fire: "화 (火)",
  Earth: "토 (土)",
  Metal: "금 (金)",
  Water: "수 (水)",
};

const birthTimeLabels: Record<string, string> = {
  unknown: "모름",
  rat: "자시 (子時)",
  ox: "축시 (丑時)",
  tiger: "인시 (寅時)",
  rabbit: "묘시 (卯時)",
  dragon: "진시 (辰時)",
  snake: "사시 (巳時)",
  horse: "오시 (午時)",
  sheep: "미시 (未時)",
  monkey: "신시 (申時)",
  rooster: "유시 (酉時)",
  dog: "술시 (戌時)",
  pig: "해시 (亥時)",
};

function MatchCard({ match, index, onSelect }: { match: MatchProfile; index: number; onSelect: (m: MatchProfile) => void }) {
  return (
    <motion.div
      key={match.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 + 0.3 }}
    >
      <Card className="bg-card/60 backdrop-blur-sm border-white/5 hover:border-primary/30 transition-all duration-300 group overflow-hidden relative" data-testid={`card-match-${match.id}`}>
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Star className="w-24 h-24 text-primary" />
        </div>
        
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl font-display text-white flex items-center gap-2">
                <span data-testid={`text-match-name-${match.id}`}>{match.name}</span> <span className="text-muted-foreground text-sm font-sans" data-testid={`text-match-age-${match.id}`}>({match.age}세)</span>
              </CardTitle>
              <CardDescription className="flex items-center gap-2 mt-1">
                {match.relationType === "Romance" && <Heart className="w-3 h-3 text-red-400" />}
                {match.relationType === "Business" && <Briefcase className="w-3 h-3 text-blue-400" />}
                {match.relationType === "Friendship" && <Users className="w-3 h-3 text-green-400" />}
                <span data-testid={`text-match-relationType-${match.id}`}>
                  {match.relationType === "Romance" ? "연애/결혼" : match.relationType === "Business" ? "비즈니스" : "친구"}
                </span>
              </CardDescription>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-primary" data-testid={`text-match-compatibility-${match.id}`}>{match.compatibility}%</span>
              <div className="text-xs text-muted-foreground">궁합도</div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pb-4">
          <p className="text-sm text-foreground/80 leading-relaxed">
            {match.description}
          </p>
          <div className="mt-4 flex gap-2">
            <Badge variant="outline" className="border-primary/40 bg-primary/15 text-primary font-medium">
              {elementLabels[match.mainElement] || match.mainElement}
            </Badge>
            <Badge variant="outline" className="border-white/20 text-foreground/80">
              {genderLabels[match.gender] || match.gender}
            </Badge>
          </div>
        </CardContent>
        
        <CardFooter>
          <Button 
            variant="secondary" 
            className="w-full hover:bg-primary hover:text-primary-foreground transition-colors" 
            data-testid={`button-view-profile-${match.id}`}
            onClick={() => onSelect(match)}
          >
            프로필 보기
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

function MatchDialog({ match, onClose }: { match: MatchProfile | null; onClose: () => void }) {
  return (
    <Dialog open={!!match} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md max-h-[85vh] overflow-y-auto bg-card/95 backdrop-blur-lg border-white/10" data-testid="dialog-match-profile">
        {match && (
          <>
            <DialogHeader className="sticky top-0 bg-card/95 backdrop-blur-lg z-10 pb-2">
              <DialogTitle className="text-2xl font-display text-primary flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <span data-testid="dialog-match-name">{match.name}</span>
                  <div className="text-sm font-normal text-muted-foreground mt-1" data-testid="dialog-match-gender">
                    {genderLabels[match.gender] || match.gender} · {match.age}세
                  </div>
                </div>
              </DialogTitle>
              <DialogDescription className="sr-only">
                {match.name}님의 프로필 정보
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> 띠 (Zodiac)
                  </div>
                  <div className="text-lg font-bold text-primary" data-testid="dialog-match-zodiac">
                    {match.zodiac?.korean || "정보 없음"}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> 태어난 시 (時)
                  </div>
                  <div className="text-lg font-bold text-primary" data-testid="dialog-match-birthTime">
                    {birthTimeLabels[match.birthTime] || match.birthTime}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1">대표 오행</div>
                  <div className="text-lg font-bold text-primary" data-testid="dialog-match-mainElement">
                    {elementLabels[match.mainElement] || match.mainElement}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1">부족한 기운</div>
                  <div className="text-lg font-bold text-accent-foreground" data-testid="dialog-match-weakness">
                    {elementLabels[match.weakness] || match.weakness}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> 행운의 색상
                  </div>
                  <div className="text-sm font-medium" data-testid="dialog-match-luckyColor">
                    {match.luckyColor}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                    <Compass className="w-3 h-3" /> 행운의 방향
                  </div>
                  <div className="text-sm font-medium" data-testid="dialog-match-luckyDirection">
                    {match.luckyDirection}
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                <div className="text-xs text-muted-foreground mb-2">오행 분포</div>
                <div className="grid grid-cols-5 gap-1 text-center">
                  <div>
                    <div className="text-xs text-muted-foreground">목</div>
                    <div className="text-sm font-medium text-green-400" data-testid="dialog-match-wood">{match.wood}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">화</div>
                    <div className="text-sm font-medium text-red-400" data-testid="dialog-match-fire">{match.fire}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">토</div>
                    <div className="text-sm font-medium text-yellow-400" data-testid="dialog-match-earth">{match.earth}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">금</div>
                    <div className="text-sm font-medium text-gray-300" data-testid="dialog-match-metal">{match.metal}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">수</div>
                    <div className="text-sm font-medium text-blue-400" data-testid="dialog-match-water">{match.water}</div>
                  </div>
                </div>
              </div>

              <div className="text-center pt-2">
                <Badge className="bg-primary/20 text-primary border-primary/30">
                  궁합도 {match.compatibility}%
                </Badge>
              </div>

              {match.compatibilityReasons && match.compatibilityReasons.length > 0 && (
                <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-pink-500/10 border border-primary/20 mt-4">
                  <div className="text-sm font-medium text-primary mb-3 flex items-center gap-2">
                    <Heart className="w-4 h-4" /> 이 분과 잘 맞는 이유
                  </div>
                  <ul className="space-y-2" data-testid="dialog-compatibility-reasons">
                    {match.compatibilityReasons.map((reason, idx) => (
                      <li key={idx} className="text-sm text-foreground/80 flex items-start gap-2">
                        <Sparkles className="w-3 h-3 text-primary mt-1 shrink-0" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function MatchList({ matches }: MatchListProps) {
  const [selectedMatch, setSelectedMatch] = useState<MatchProfile | null>(null);
  const [showAllRomance, setShowAllRomance] = useState(false);
  const [showAllFriendship, setShowAllFriendship] = useState(false);
  const [showAllBusiness, setShowAllBusiness] = useState(false);
  const INITIAL_SHOW_COUNT = 10;
  const MIN_COMPATIBILITY_THRESHOLD = 80;
  const HIGH_COMPATIBILITY_THRESHOLD = 90;

  // Handle both categorized and flat array formats
  const isCategorized = matches && !Array.isArray(matches) && 'romance' in matches;
  const categorizedMatches = isCategorized ? matches as CategorizedMatches : null;
  const flatMatches = Array.isArray(matches) ? matches : [];

  if (categorizedMatches) {
    // Filter out matches below 80% compatibility
    const filteredRomance = categorizedMatches.romance.filter(m => m.compatibility >= MIN_COMPATIBILITY_THRESHOLD);
    const filteredFriendship = categorizedMatches.friendship.filter(m => m.compatibility >= MIN_COMPATIBILITY_THRESHOLD);
    const filteredBusiness = categorizedMatches.business.filter(m => m.compatibility >= MIN_COMPATIBILITY_THRESHOLD);
    
    // Filter to only show matches with 90%+ compatibility beyond the initial count
    const highCompatRomance = filteredRomance.filter(m => m.compatibility >= HIGH_COMPATIBILITY_THRESHOLD);
    const highCompatFriendship = filteredFriendship.filter(m => m.compatibility >= HIGH_COMPATIBILITY_THRESHOLD);
    const highCompatBusiness = filteredBusiness.filter(m => m.compatibility >= HIGH_COMPATIBILITY_THRESHOLD);
    
    const romanceToShow = showAllRomance 
      ? filteredRomance.slice(0, INITIAL_SHOW_COUNT).concat(highCompatRomance.filter(m => !filteredRomance.slice(0, INITIAL_SHOW_COUNT).includes(m)))
      : filteredRomance.slice(0, INITIAL_SHOW_COUNT);
    const friendshipToShow = showAllFriendship 
      ? filteredFriendship.slice(0, INITIAL_SHOW_COUNT).concat(highCompatFriendship.filter(m => !filteredFriendship.slice(0, INITIAL_SHOW_COUNT).includes(m)))
      : filteredFriendship.slice(0, INITIAL_SHOW_COUNT);
    const businessToShow = showAllBusiness 
      ? filteredBusiness.slice(0, INITIAL_SHOW_COUNT).concat(highCompatBusiness.filter(m => !filteredBusiness.slice(0, INITIAL_SHOW_COUNT).includes(m)))
      : filteredBusiness.slice(0, INITIAL_SHOW_COUNT);
    
    // Only show "더보기" if there are more 90%+ matches beyond the initial count
    const moreHighCompatRomance = highCompatRomance.filter(m => !filteredRomance.slice(0, INITIAL_SHOW_COUNT).includes(m));
    const moreHighCompatFriendship = highCompatFriendship.filter(m => !filteredFriendship.slice(0, INITIAL_SHOW_COUNT).includes(m));
    const moreHighCompatBusiness = highCompatBusiness.filter(m => !filteredBusiness.slice(0, INITIAL_SHOW_COUNT).includes(m));
    
    const hasMoreRomance = moreHighCompatRomance.length > 0;
    const hasMoreFriendship = moreHighCompatFriendship.length > 0;
    const hasMoreBusiness = moreHighCompatBusiness.length > 0;

    return (
      <>
        {/* Romance/Marriage Section - Opposite Gender */}
        {filteredRomance.length > 0 && (
          <div className="mb-8">
            <h4 className="text-xl font-display text-pink-400 mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5" /> 결혼/연애 궁합 (이성)
              <span className="text-sm text-muted-foreground font-normal">
                ({filteredRomance.length}명)
              </span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
              {romanceToShow.map((match, index) => (
                <MatchCard key={match.id} match={match} index={index} onSelect={setSelectedMatch} />
              ))}
            </div>
            {hasMoreRomance && !showAllRomance && (
              <div className="text-center mt-6">
                <Button 
                  variant="outline" 
                  onClick={() => setShowAllRomance(true)}
                  className="border-pink-500/30 text-pink-400 hover:bg-pink-500/10"
                  data-testid="button-show-more-romance"
                >
                  90%+ 궁합 더보기 ({moreHighCompatRomance.length}명)
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Friendship Section */}
        {filteredFriendship.length > 0 && (
          <div className="mb-8">
            <h4 className="text-xl font-display text-green-400 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5" /> 친구 궁합
              <span className="text-sm text-muted-foreground font-normal">
                ({filteredFriendship.length}명)
              </span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
              {friendshipToShow.map((match, index) => (
                <MatchCard key={match.id} match={match} index={index} onSelect={setSelectedMatch} />
              ))}
            </div>
            {hasMoreFriendship && !showAllFriendship && (
              <div className="text-center mt-6">
                <Button 
                  variant="outline" 
                  onClick={() => setShowAllFriendship(true)}
                  className="border-green-500/30 text-green-400 hover:bg-green-500/10"
                  data-testid="button-show-more-friendship"
                >
                  90%+ 궁합 더보기 ({moreHighCompatFriendship.length}명)
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Business Section */}
        {filteredBusiness.length > 0 && (
          <div className="mb-8">
            <h4 className="text-xl font-display text-blue-400 mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5" /> 비즈니스 궁합
              <span className="text-sm text-muted-foreground font-normal">
                ({filteredBusiness.length}명)
              </span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
              {businessToShow.map((match, index) => (
                <MatchCard key={match.id} match={match} index={index} onSelect={setSelectedMatch} />
              ))}
            </div>
            {hasMoreBusiness && !showAllBusiness && (
              <div className="text-center mt-6">
                <Button 
                  variant="outline" 
                  onClick={() => setShowAllBusiness(true)}
                  className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                  data-testid="button-show-more-business"
                >
                  90%+ 궁합 더보기 ({moreHighCompatBusiness.length}명)
                </Button>
              </div>
            )}
          </div>
        )}

        {filteredRomance.length === 0 && filteredFriendship.length === 0 && filteredBusiness.length === 0 && (
          <div className="text-center text-muted-foreground py-8">
            아직 80% 이상 궁합이 맞는 프로필이 없습니다.
          </div>
        )}

        <MatchDialog match={selectedMatch} onClose={() => setSelectedMatch(null)} />
      </>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
        {flatMatches.map((match, index) => (
          <motion.div
            key={match.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.5 }}
          >
            <Card className="bg-card/60 backdrop-blur-sm border-white/5 hover:border-primary/30 transition-all duration-300 group overflow-hidden relative" data-testid={`card-match-${match.id}`}>
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Star className="w-24 h-24 text-primary" />
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl font-display text-white flex items-center gap-2">
                      <span data-testid={`text-match-name-${match.id}`}>{match.name}</span> <span className="text-muted-foreground text-sm font-sans" data-testid={`text-match-age-${match.id}`}>({match.age}세)</span>
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      {match.relationType === "Romance" && <Heart className="w-3 h-3 text-red-400" />}
                      {match.relationType === "Business" && <Briefcase className="w-3 h-3 text-blue-400" />}
                      {match.relationType === "Friendship" && <Users className="w-3 h-3 text-green-400" />}
                      <span data-testid={`text-match-relationType-${match.id}`}>{match.relationType} Match</span>
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary" data-testid={`text-match-compatibility-${match.id}`}>{match.compatibility}%</span>
                    <div className="text-xs text-muted-foreground">궁합도</div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pb-4">
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {match.description}
                </p>
                <div className="mt-4 flex gap-2">
                  <Badge variant="outline" className="border-primary/40 bg-primary/15 text-primary font-medium">
                    {elementLabels[match.mainElement] || match.mainElement}
                  </Badge>
                  <Badge variant="outline" className="border-white/20 text-foreground/80">
                    {genderLabels[match.gender] || match.gender}
                  </Badge>
                </div>
              </CardContent>
              
              <CardFooter>
                <Button 
                  variant="secondary" 
                  className="w-full hover:bg-primary hover:text-primary-foreground transition-colors" 
                  data-testid={`button-view-profile-${match.id}`}
                  onClick={() => setSelectedMatch(match)}
                >
                  프로필 보기
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!selectedMatch} onOpenChange={(open) => !open && setSelectedMatch(null)}>
        <DialogContent className="max-w-md bg-card/95 backdrop-blur-lg border-white/10" data-testid="dialog-match-profile">
          {selectedMatch && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display text-primary flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <span data-testid="dialog-match-name">{selectedMatch.name}</span>
                    <div className="text-sm font-normal text-muted-foreground mt-1" data-testid="dialog-match-gender">
                      {genderLabels[selectedMatch.gender] || selectedMatch.gender} · {selectedMatch.age}세
                    </div>
                  </div>
                </DialogTitle>
                <DialogDescription className="sr-only">
                  {selectedMatch.name}님의 프로필 정보
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> 띠 (Zodiac)
                    </div>
                    <div className="text-lg font-bold text-primary" data-testid="dialog-match-zodiac">
                      {selectedMatch.zodiac?.korean || "정보 없음"}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> 태어난 시 (時)
                    </div>
                    <div className="text-lg font-bold text-primary" data-testid="dialog-match-birthTime">
                      {birthTimeLabels[selectedMatch.birthTime] || selectedMatch.birthTime}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1">대표 오행</div>
                    <div className="text-lg font-bold text-primary" data-testid="dialog-match-mainElement">
                      {elementLabels[selectedMatch.mainElement] || selectedMatch.mainElement}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1">부족한 기운</div>
                    <div className="text-lg font-bold text-accent-foreground" data-testid="dialog-match-weakness">
                      {elementLabels[selectedMatch.weakness] || selectedMatch.weakness}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> 행운의 색상
                    </div>
                    <div className="text-sm font-medium" data-testid="dialog-match-luckyColor">
                      {selectedMatch.luckyColor}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Compass className="w-3 h-3" /> 행운의 방향
                    </div>
                    <div className="text-sm font-medium" data-testid="dialog-match-luckyDirection">
                      {selectedMatch.luckyDirection}
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-background/50 border border-white/5">
                  <div className="text-xs text-muted-foreground mb-2">오행 분포</div>
                  <div className="grid grid-cols-5 gap-1 text-center">
                    <div>
                      <div className="text-xs text-muted-foreground">목</div>
                      <div className="text-sm font-medium text-green-400" data-testid="dialog-match-wood">{selectedMatch.wood}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">화</div>
                      <div className="text-sm font-medium text-red-400" data-testid="dialog-match-fire">{selectedMatch.fire}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">토</div>
                      <div className="text-sm font-medium text-yellow-400" data-testid="dialog-match-earth">{selectedMatch.earth}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">금</div>
                      <div className="text-sm font-medium text-gray-300" data-testid="dialog-match-metal">{selectedMatch.metal}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">수</div>
                      <div className="text-sm font-medium text-blue-400" data-testid="dialog-match-water">{selectedMatch.water}%</div>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <Badge className="bg-primary/20 text-primary border-primary/30">
                    궁합도 {selectedMatch.compatibility}%
                  </Badge>
                </div>

                {selectedMatch.compatibilityReasons && selectedMatch.compatibilityReasons.length > 0 && (
                  <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-pink-500/10 border border-primary/20 mt-4">
                    <div className="text-sm font-medium text-primary mb-3 flex items-center gap-2">
                      <Heart className="w-4 h-4" /> 이 분과 잘 맞는 이유
                    </div>
                    <ul className="space-y-2" data-testid="dialog-compatibility-reasons">
                      {selectedMatch.compatibilityReasons.map((reason, idx) => (
                        <li key={idx} className="text-sm text-foreground/80 flex items-start gap-2">
                          <Sparkles className="w-3 h-3 text-primary mt-1 shrink-0" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
