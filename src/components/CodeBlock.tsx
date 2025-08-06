import { InteractiveCard } from './InteractiveCard';

export const CodeBlock = ({ delay = 0 }: { delay?: number }) => {
  return (
    <InteractiveCard delay={delay} className="bg-secondary/30 font-mono text-sm">
      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-destructive"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="space-y-1 text-muted-foreground">
          <div><span className="text-blue-400">const</span> <span className="text-white">stage</span> = <span className="text-orange-400">document</span>.<span className="text-blue-300">querySelector</span>(<span className="text-green-400">'svg'</span>)</div>
          <div><span className="text-blue-400">const</span> <span className="text-red-400">hit</span> = <span className="text-orange-400">document</span>.<span className="text-blue-300">querySelector</span>(<span className="text-green-400">'div'</span>)</div>
          <div><span className="text-blue-400">let</span> <span className="text-white">mPos</span> = {`{x:50, y:50}`}</div>
          <div></div>
          <div><span className="text-purple-400">for</span> (<span className="text-blue-400">let</span> <span className="text-white">i</span>=<span className="text-green-300">0</span>; <span className="text-white">i</span>&lt;<span className="text-green-300">10</span>; <span className="text-white">i</span>++) {`{`}</div>
          <div className="ml-4"><span className="text-purple-400">for</span> (<span className="text-blue-400">let</span> <span className="text-white">y</span>=<span className="text-green-300">1</span>; <span className="text-white">y</span>&lt;<span className="text-green-300">10</span>; <span className="text-white">y</span>++) {`{`}</div>
        </div>
      </div>
    </InteractiveCard>
  );
};