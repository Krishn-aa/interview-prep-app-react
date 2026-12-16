import { Braces, Workflow, Server, Network, Coffee, BookOpen, type LucideIcon } from 'lucide-react';

const map: Record<string, LucideIcon> = { braces: Braces, workflow: Workflow, server: Server, network: Network, coffee: Coffee };
export const trackIcon = (name?: string): LucideIcon => (name && map[name]) || BookOpen;
