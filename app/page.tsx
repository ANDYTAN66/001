import UploadZone from '@/components/UploadZone';
import { FadeIn } from '@/components/FadeIn';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 flex flex-col items-center justify-center p-6 sm:p-24 relative overflow-hidden">

      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-400/10 rounded-full blur-3xl" />
      </div>

      <div className="z-10 w-full max-w-4xl space-y-12">
        <FadeIn className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 p-2">
            Smart Store Advisor
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            AI-powered diagnosis for your automotive service store.
            Upload your monthly operating data to get instant insights and actionable 4WHY plans.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <UploadZone />
        </FadeIn>
      </div>

    </main>
  );
}
