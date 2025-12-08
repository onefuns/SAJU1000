import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Briefcase, Users, Star } from "lucide-react";
import { motion } from "framer-motion";

interface MatchProfile {
  id: string;
  name: string;
  age: number;
  compatibility: number;
  relationType: "Romance" | "Business" | "Friendship";
  mainElement: string;
  description: string;
}

interface MatchListProps {
  matches: MatchProfile[];
}

export function MatchList({ matches }: MatchListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
      {matches.map((match, index) => (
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
                  <CardTitle className="text-xl font-display text-primary-foreground flex items-center gap-2">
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
                <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary-foreground/80">
                  Main: {match.mainElement}
                </Badge>
                <Badge variant="outline" className="border-white/10 text-muted-foreground">
                  Highly Recommended
                </Badge>
              </div>
            </CardContent>
            
            <CardFooter>
              <Button variant="secondary" className="w-full hover:bg-primary hover:text-primary-foreground transition-colors" data-testid={`button-view-profile-${match.id}`}>
                프로필 보기
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
