import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type SajuProfile } from "@/lib/saju-mock";

interface ElementChartProps {
  data: SajuProfile['elements'];
}

export function ElementChart({ data }: ElementChartProps) {
  const chartData = [
    { subject: "목 (Wood)", A: data.wood, fullMark: 100 },
    { subject: "화 (Fire)", A: data.fire, fullMark: 100 },
    { subject: "토 (Earth)", A: data.earth, fullMark: 100 },
    { subject: "금 (Metal)", A: data.metal, fullMark: 100 },
    { subject: "수 (Water)", A: data.water, fullMark: 100 },
  ];

  return (
    <Card className="bg-transparent border-none shadow-none">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-primary font-display">오행 분석 (Five Elements)</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid stroke="rgba(255,255,255,0.2)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#dbeafe', fontSize: 12 }} />
            <Radar
              name="My Elements"
              dataKey="A"
              stroke="hsl(var(--primary))"
              fill="hsl(var(--primary))"
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
