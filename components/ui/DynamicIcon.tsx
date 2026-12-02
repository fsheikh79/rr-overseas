import {
  Award,
  Check,
  Droplets,
  FlaskConical,
  Flower2,
  Gem,
  Globe,
  Handshake,
  Headset,
  Leaf,
  Mountain,
  Package,
  ShieldCheck,
  Ship,
  Smile,
  Sparkles,
  Sprout,
  Tag,
  type LucideIcon,
} from "lucide-react";

/** Maps icon names stored in /data to lucide components. */
const icons: Record<string, LucideIcon> = {
  Award,
  Check,
  Droplets,
  FlaskConical,
  Flower2,
  Gem,
  Globe,
  Handshake,
  Headset,
  Leaf,
  Mountain,
  Package,
  ShieldCheck,
  Ship,
  Smile,
  Sparkles,
  Sprout,
  Tag,
};

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Leaf;
  return <Icon aria-hidden className={className} />;
}
