import {
  Home, User, Cpu, Briefcase, FolderGit2, Award,
  Trophy, Image, FileText, Mail,
} from 'lucide-react';

export const navLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/about', label: 'About', icon: User },
  { to: '/skills', label: 'Skills', icon: Cpu },
  { to: '/experience', label: 'Experience', icon: Briefcase },
  { to: '/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/certifications', label: 'Certifications', icon: Award },
  { to: '/achievements', label: 'Achievements', icon: Trophy },
  { to: '/gallery', label: 'Gallery', icon: Image },
  { to: '/resume', label: 'Resume', icon: FileText },
  { to: '/contact', label: 'Contact', icon: Mail },
];
