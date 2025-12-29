import { LucideIcon } from 'lucide-react';

export interface LayerData {
  id: string;
  title: string;
  subtitle: string;
  tools: string[];
  description: string;
  icon: LucideIcon;
}

export type RegisterRef = (id: string, type: 'source' | 'target', el: HTMLElement | null) => void;
