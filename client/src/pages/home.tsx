import { SajuForm } from "@/components/saju-form";
import { AdSense } from "@/components/adsense";
import generatedImage from "@assets/generated_images/mystical_dark_oriental_background_with_constellation_patterns.png";

export default function Home() {
  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${generatedImage})` }}
      />
      <div className="absolute inset-0 z-0 bg-black/50 backdrop-blur-[1px]" />
      
      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center gap-8">
        <header className="text-center space-y-4 animate-in fade-in slide-in-from-top-10 duration-1000">
          <h1 className="text-5xl md:text-7xl font-display text-transparent bg-clip-text bg-gradient-to-b from-primary to-amber-700 drop-shadow-sm filter">
            사주천
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 font-serif tracking-wide">
            SajuCheon: 사주와 사주천의 짝
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto opacity-50" />
        </header>

        <SajuForm />
        
        {/* Ad at bottom */}
        <div className="w-full max-w-md mt-4">
          <AdSense className="rounded-lg overflow-hidden bg-black/30" />
        </div>
      </div>
    </div>
  );
}
