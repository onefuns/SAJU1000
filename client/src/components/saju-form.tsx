import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "이름을 2자 이상 입력해주세요.",
  }),
  birthYear: z.string().min(4, { message: "연도 4자리를 입력해주세요." }).max(4).refine((val) => {
    const year = parseInt(val);
    return year >= 1900 && year <= new Date().getFullYear();
  }, { message: "올바른 연도를 입력해주세요." }),
  birthMonth: z.string().min(1, { message: "월을 입력해주세요." }).refine((val) => {
    const month = parseInt(val);
    return month >= 1 && month <= 12;
  }, { message: "1-12 사이의 월을 입력해주세요." }),
  birthDay: z.string().min(1, { message: "일을 입력해주세요." }).refine((val) => {
    const day = parseInt(val);
    return day >= 1 && day <= 31;
  }, { message: "1-31 사이의 일을 입력해주세요." }),
  birthTime: z.string(),
  calendarType: z.enum(["solar", "lunar"]),
  gender: z.enum(["male", "female"]),
});

export function SajuForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      birthYear: "",
      birthMonth: "",
      birthDay: "",
      birthTime: "unknown",
      calendarType: "solar",
      gender: "female",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    
    try {
      const birthDate = `${values.birthYear}-${values.birthMonth.padStart(2, '0')}-${values.birthDay.padStart(2, '0')}`;
      
      const response = await fetch("/api/profiles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          birthDate,
          birthTime: values.birthTime,
          calendarType: values.calendarType,
          gender: values.gender,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create profile");
      }

      const profile = await response.json();
      setLocation(`/result/${profile.id}`);
    } catch (error) {
      console.error("Error creating profile:", error);
      alert("프로필 생성에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-md p-8 rounded-xl bg-card/80 backdrop-blur-md border border-white/10 shadow-2xl"
    >
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-display text-primary mb-2">운명 분석</h2>
        <p className="text-muted-foreground font-serif text-sm">
          당신의 생년월일을 입력하여<br/>사주천에서 인연을 찾으세요
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary/80">이름 (Name)</FormLabel>
                <FormControl>
                  <Input placeholder="홍길동" {...field} className="bg-background/50 border-white/10 focus:border-primary/50" data-testid="input-name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div>
            <label className="text-sm font-medium text-primary/80 mb-2 block">생년월일</label>
            <div className="grid grid-cols-3 gap-2">
              <FormField
                control={form.control}
                name="birthYear"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        type="number" 
                        inputMode="numeric"
                        placeholder="년 (예: 1990)" 
                        {...field} 
                        className="bg-background/50 border-white/10 focus:border-primary/50 text-center" 
                        data-testid="input-birthYear"
                        maxLength={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="birthMonth"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        type="number" 
                        inputMode="numeric"
                        placeholder="월 (1-12)" 
                        {...field} 
                        className="bg-background/50 border-white/10 focus:border-primary/50 text-center" 
                        data-testid="input-birthMonth"
                        min={1}
                        max={12}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="birthDay"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        type="number" 
                        inputMode="numeric"
                        placeholder="일 (1-31)" 
                        {...field} 
                        className="bg-background/50 border-white/10 focus:border-primary/50 text-center" 
                        data-testid="input-birthDay"
                        min={1}
                        max={31}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <FormField
            control={form.control}
            name="birthTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary/80">태어난 시간</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-background/50 border-white/10 focus:border-primary/50 w-full" data-testid="select-birthTime">
                      <SelectValue placeholder="시간 선택" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-[60vh] overflow-y-auto" position="popper">
                    <SelectItem value="unknown">모름</SelectItem>
                    <SelectItem value="rat">자시 (23:30~01:29)</SelectItem>
                    <SelectItem value="ox">축시 (01:30~03:29)</SelectItem>
                    <SelectItem value="tiger">인시 (03:30~05:29)</SelectItem>
                    <SelectItem value="rabbit">묘시 (05:30~07:29)</SelectItem>
                    <SelectItem value="dragon">진시 (07:30~09:29)</SelectItem>
                    <SelectItem value="snake">사시 (09:30~11:29)</SelectItem>
                    <SelectItem value="horse">오시 (11:30~13:29)</SelectItem>
                    <SelectItem value="sheep">미시 (13:30~15:29)</SelectItem>
                    <SelectItem value="monkey">신시 (15:30~17:29)</SelectItem>
                    <SelectItem value="rooster">유시 (17:30~19:29)</SelectItem>
                    <SelectItem value="dog">술시 (19:30~21:29)</SelectItem>
                    <SelectItem value="pig">해시 (21:30~23:29)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="calendarType"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel className="text-primary/80">양력 / 음력</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex space-x-4"
                  >
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="solar" className="border-primary text-primary" data-testid="radio-solar" />
                      </FormControl>
                      <FormLabel className="font-normal cursor-pointer">양력 (Solar)</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="lunar" className="border-primary text-primary" data-testid="radio-lunar" />
                      </FormControl>
                      <FormLabel className="font-normal cursor-pointer">음력 (Lunar)</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel className="text-primary/80">성별</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex space-x-4"
                  >
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="male" className="border-primary text-primary" data-testid="radio-male" />
                      </FormControl>
                      <FormLabel className="font-normal cursor-pointer">남자 (Male)</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="female" className="border-primary text-primary" data-testid="radio-female" />
                      </FormControl>
                      <FormLabel className="font-normal cursor-pointer">여자 (Female)</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display text-lg py-6"
            disabled={isLoading}
            data-testid="button-submit"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                천기누설 중...
              </>
            ) : (
              "결과 확인하기"
            )}
          </Button>
        </form>
      </Form>
    </motion.div>
  );
}
