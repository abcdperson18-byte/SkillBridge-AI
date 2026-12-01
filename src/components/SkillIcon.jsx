import React from 'react';
import {
  Award,
  BarChart3,
  Bot,
  BrainCircuit,
  Code2,
  Compass,
  Flame,
  GraduationCap,
  Hammer,
  Megaphone,
  MessageSquare,
  Palette,
  Rocket,
  Sparkles,
  Target,
  Wallet,
} from 'lucide-react';

const ICON_MAP = {
  MessageSquare,
  Megaphone,
  Code2,
  BarChart3,
  BrainCircuit,
  Palette,
  Wallet,
  Rocket,
  Sparkles,
  GraduationCap,
  Target,
  Hammer,
  Bot,
  Flame,
  Compass,
  Award,
};

export default function SkillIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
