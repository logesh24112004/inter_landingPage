import { Button } from '@/components/ui/button';

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              DevSpace
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                Careers
                <span className="bg-primary/20 text-primary px-2 py-0.5 rounded-full text-xs">2</span>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Blog</a>
              {/* <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Changelog</a> */}
            </div>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-full font-medium">
            Login
          </Button>
        </div>
      </div>
    </nav>
  );
};