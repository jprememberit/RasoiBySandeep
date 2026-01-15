
import DotGrid from "../DotGrid";

export default function DotGridBackground() {
  return (
    <div className="dotgrid-bg">
      <DotGrid
        dotSize={2}
        gap={28}
        baseColor="#ffffff"
        activeColor="#ffffff"
        proximity={140}
        speedTrigger={120}
        shockRadius={220}
        shockStrength={4}
        resistance={800}
        returnDuration={1.6}
      />
    </div>
  );
}
