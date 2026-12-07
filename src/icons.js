// Icons: react-icons (Lucide set "lu" for UI, "fa6" for brands, "si" for technology logos).
import { LuCloud, LuCode, LuGauge, LuGlobe, LuLifeBuoy, LuPalette, LuSmartphone,
   LuTrendingUp, LuBotMessageSquare, LuBot } from "react-icons/lu";
import { FaAws, FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SiDjango, SiDocker, SiGit, SiJavascript, SiFlutter, SiPostgresql, SiPython, SiReact, SiSupabase, SiFirebase, SiTailwindcss, SiTypescript } from "react-icons/si";

export const serviceIcons = {
  web: LuGlobe, mobile: LuSmartphone, software: LuCode, design: LuPalette,
  seo: LuTrendingUp, cloud: LuCloud, perf: LuGauge, support: LuLifeBuoy,
  automation: LuBotMessageSquare, voice: LuBot,
};

// [Icon, brand color]
export const techIcons = {
  python: [SiPython, "#ebd008"], django: [SiDjango, "#44B78B"], react: [SiReact, "#61DAFB"],
  flutter: [SiFlutter, "#2496ED"], javascript: [SiJavascript, "#F7DF1E"], typescript: [SiTypescript, "#3178C6"],
  tailwind: [SiTailwindcss, "#06B6D4"], postgresql: [SiPostgresql, "#4169E1"], supabase: [SiSupabase, "#3ECF8E"],
  firebase: [SiFirebase, "#f8cb00"], aws: [FaAws, "#FF9900"], docker: [SiDocker, "#2496ED"], git: [SiGit, "#F05032"],
};

export const socials = [
  { name: "LinkedIn", Icon: FaLinkedinIn, href: "#" },
  { name: "GitHub", Icon: FaGithub, href: "#" },
  { name: "X (Twitter)", Icon: FaXTwitter, href: "#" },
  { name: "Instagram", Icon: FaInstagram, href: "#" },
];
