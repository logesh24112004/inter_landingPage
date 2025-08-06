import { InteractiveCard } from './InteractiveCard';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  delay?: number;
  className?: string;
  size?: 'default' | 'large';
}

export const FeatureCard = ({ 
  icon, 
  title, 
  description, 
  badge, 
  delay = 0, 
  className,
  size = 'default'
}: FeatureCardProps) => {
  // Assign different animation variants to cards
  const getCardVariant = () => {
    const variants = ['scale'] as const;
    const hash = title.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    return variants[hash % variants.length];
  };

  return (
    <InteractiveCard 
      delay={delay}
      variant={getCardVariant()}
      className={cn(
        'group cursor-pointer hover:shadow-2xl',
        size === 'large' ? 'md:col-span-2' : '',
        className
      )}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              {icon}
            </div>
            <h3 className="font-semibold text-lg text-foreground">{title}</h3>
          </div>
          {badge && (
            <span className="bg-primary/20 text-primary px-2 py-1 rounded-md text-xs font-medium">
              {badge}
            </span>
          )}
        </div>
        <p className="text-muted-foreground leading-relaxed flex-1">
          {description}
        </p>
      </div>
    </InteractiveCard>
  );
};