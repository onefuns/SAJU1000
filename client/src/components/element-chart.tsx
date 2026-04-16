import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type SajuProfile } from "@/lib/saju-mock";

interface ElementChartProps {
  data: SajuProfile['elements'];
}

const elementColors: Record<string, string> = {
  wood: "bg-green-500",
  fire: "bg-red-500",
  earth: "bg-yellow-600",
  metal: "bg-gray-300",
  water: "bg-blue-500",
};

const elementNames: Record<string, string> = {
  wood: "목 (木)",
  fire: "화 (火)",
  earth: "토 (土)",
  metal: "금 (金)",
  water: "수 (水)",
};

export function ElementChart({ data }: ElementChartProps) {
  const total = data.wood + data.fire + data.earth + data.metal + data.water;
  
  const chartData = [
    { subject: "목 (Wood)", A: data.wood, fullMark: 8 },
    { subject: "화 (Fire)", A: data.fire, fullMark: 8 },
    { subject: "토 (Earth)", A: data.earth, fullMark: 8 },
    { subject: "금 (Metal)", A: data.metal, fullMark: 8 },
    { subject: "수 (Water)", A: data.water, fullMark: 8 },
  ];

  const percentages = {
    wood: total > 0 ? Math.round((data.wood / total) * 100) : 0,
    fire: total > 0 ? Math.round((data.fire / total) * 100) : 0,
    earth: total > 0 ? Math.round((data.earth / total) * 100) : 0,
    metal: total > 0 ? Math.round((data.metal / total) * 100) : 0,
    water: total > 0 ? Math.round((data.water / total) * 100) : 0,
  };

  return (
    <Card className="bg-transparent border-none shadow-none">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-primary font-display">오행 분석 (Five Elements)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="60%" data={chartData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
              <PolarGrid stroke="rgba(255,255,255,0.2)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: '#dbeafe', fontSize: 11 }}
                tickSize={8}
              />
              <Radar
                name="My Elements"
                dataKey="A"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.4}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="space-y-2 pt-2" data-testid="element-percentages">
          {(["wood", "fire", "earth", "metal", "water"] as const).map((element) => (
            <div key={element} className="flex items-center gap-3" data-testid={`element-percentage-${element}`}>
              <div className={`w-3 h-3 rounded-full ${elementColors[element]}`} />
              <span className="text-sm text-muted-foreground w-16">{elementNames[element]}</span>
              <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${elementColors[element]} transition-all duration-500`}
                  style={{ width: `${percentages[element]}%` }}
                />
              </div>
              <span className="text-sm font-medium text-foreground w-12 text-right">
                {percentages[element]}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
