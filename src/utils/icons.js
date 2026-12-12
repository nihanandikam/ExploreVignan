import {
  Banknote, Bed, BookOpen, Briefcase, Building2, Bus, ClipboardList, Clock, Cog, Cpu, Dna,
  FileText, FlaskConical, GraduationCap, HardHat, HeartHandshake, Landmark, Layers, LayoutGrid,
  LineChart, Mail, MapPin, Phone, Pill, Presentation, Radio, ShieldCheck, Sigma, Stethoscope,
  Theater, Trophy, User, Users, Utensils, Wallet, Zap,
} from 'lucide-react';

// Data files refer to icons by name; register any new icon here.
const iconMap = {
  Banknote, Bed, BookOpen, Briefcase, Building2, Bus, ClipboardList, Clock, Cog, Cpu, Dna,
  FileText, FlaskConical, GraduationCap, HardHat, HeartHandshake, Landmark, Layers, LayoutGrid,
  LineChart, Mail, MapPin, Phone, Pill, Presentation, Radio, ShieldCheck, Sigma, Stethoscope,
  Theater, Trophy, User, Users, Utensils, Wallet, Zap,
};

export const getIcon = (name) => iconMap[name] || Building2;
