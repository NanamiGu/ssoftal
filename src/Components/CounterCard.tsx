import type { ReactNode } from "react";
import { useRef, useState, useEffect } from "react";

interface CounterCardProps {
  label: string;
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  icon?: ReactNode;
  className?: string;
}

const CounterCard = ({
  label,
  target,
  suffix = "",
  prefix = "",
  duration = 2000,
  icon,
  className,
}: CounterCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const startTime = performance.now();
    let animationFrame = 0;

    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setValue(Math.round(target * progress));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    animationFrame = window.requestAnimationFrame(animate);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [duration, inView, target]);

  return (
    <div
      ref={ref}
      className={`flex min-h-24 flex-col justify-between gap-1.5 p-4 text-center text-white/90 sm:min-h-28 sm:p-6 ${className ?? ""}`}
    >
      {icon && (
        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center text-white ring-1 ring-inset ring-emerald-400/20">
          {icon}
        </div>
      )}
      <p className="mb-0 text-3xl font-bold leading-none tabular-nums text-white sm:text-4xl lg:text-5xl">
        {prefix}{value.toLocaleString()}{suffix}
      </p>
      <p className="text-sm font-medium text-white/90 sm:text-lg">{label}</p>
    </div>
  );
};

export default CounterCard;