import {
  Droplets,
  FlaskConical,
  Flower2,
  Globe,
  Headset,
  Leaf,
  Mountain,
  Package,
  ShieldCheck,
  Ship,
  Sparkles,
  Sprout,
  Tag,
  type LucideIcon,
} from "lucide-react";

/** Maps icon names stored in /data to lucide components. */
const icons: Record<string, LucideIcon> = {
  Droplets,
  FlaskConical,
  Flower2,
  Globe,
  Headset,
  Leaf,
  Mountain,
  Package,
  ShieldCheck,
  Ship,
  Sparkles,
  Sprout,
  Tag,
};

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Leaf;
  return <Icon aria-hidden className={className} />;
}
