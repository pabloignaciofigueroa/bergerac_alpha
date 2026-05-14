// src/components/ui/_icons.ts
// Registro curado de íconos Lucide para las primitivas Bergerac.
// Permite usar `<Button icon="ArrowRight" />` con un prop string.
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  Compass,
  PenTool,
  Cpu,
  Mail,
  Send,
  Check,
  Globe,
  Palette,
  Wand2,
  Rocket,
  Eye,
  Code,
  Zap,
} from "@lucide/astro";

export const iconRegistry = {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  Compass,
  PenTool,
  Cpu,
  Mail,
  Send,
  Check,
  Globe,
  Palette,
  Wand2,
  Rocket,
  Eye,
  Code,
  Zap,
} as const;

export type IconName = keyof typeof iconRegistry;

export function resolveIcon(name: IconName | undefined) {
  if (!name) return null;
  return iconRegistry[name] ?? null;
}
