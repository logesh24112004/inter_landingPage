import { Navigation } from '@/components/Navigation';
import { FeatureCard } from '@/components/FeatureCard';
import { CodeBlock } from '@/components/CodeBlock';
import { CursorGlow } from '@/components/CursorGlow';
import { GlobeAnimation } from '@/components/GlobeAnimation';
import { Calendar, Code, Zap, Users, GitBranch, MessageSquare, Activity, Bot, Shield, Sparkles } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <CursorGlow />
      <Navigation />
      
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <main className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-7xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent animate-fade-in">
              {/* Developer Workspace */}  Let's Build With Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Contact Us To Get Started, Get Touch With Us
            </p>
          </div>

          {/* Features Grid with Globe Background */}
          <div className="relative">
            {/* Globe Animation Background */}
            <div className="absolute inset-0 -top-20 -bottom-20">
              <GlobeAnimation />
            </div>
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <FeatureCard
              icon={<Calendar className="w-5 h-5 text-primary" />}
              title="Meet"
              description="Start a new meeting on Google Meet - all participants can join"
              delay={100}
            />
            
            <FeatureCard
              icon={<Code className="w-5 h-5 text-primary" />}
              title="Zoom"
              description="Start a new meeting on Zoom - all participants can join seamlessly"
              delay={200}
            />

            <FeatureCard
              icon={<Zap className="w-5 h-5 text-primary" />}
              title="Slash commands"
              description="Create meetings, issues and more in just seconds."
              size="large"
              delay={300}
            />

            <FeatureCard
              icon={<MessageSquare className="w-5 h-5 text-primary" />}
              title="Embeds"
              description="Info at a glance."
              delay={400}
            />

            <FeatureCard
              icon={<Activity className="w-5 h-5 text-primary" />}
              title="Activity channels"
              description="Stay in the know. On the go."
              delay={500}
            />

            <FeatureCard
              icon={<GitBranch className="w-5 h-5 text-primary" />}
              title="Auto resource pinning"
              description="We'll keep track of what's important in chat."
              delay={600}
            />

            <div className="md:col-span-2">
              <CodeBlock delay={700} />
            </div>

            <FeatureCard
              icon={<Users className="w-5 h-5 text-primary" />}
              title="Collaborative debugging"
              description="Share and collaboratively debug code - together."
              delay={800}
            />

            <FeatureCard
              icon={<Bot className="w-5 h-5 text-primary" />}
              title="AI auto summarize"
              description="Get the gist, without the fluff."
              delay={900}
            />

            <FeatureCard
              icon={<Shield className="w-5 h-5 text-primary" />}
              title="Secure by design"
              description="Enterprise-grade security with end-to-end encryption."
              delay={1000}
            />

            <FeatureCard
              icon={<Sparkles className="w-5 h-5 text-primary" />}
              title="Smart workflows"
              description="Automate repetitive tasks and focus on what matters."
              delay={1100}
            />
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center">
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-primary/50 to-secondary/50 animate-glow-pulse">
              <div className="bg-background rounded-full px-8 py-3">
                <span className="text-sm font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  ✨ Experience the future of development
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
