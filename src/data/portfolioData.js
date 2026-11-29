import {
  Video,
  Palette,
  Layers,
  Server,
  Database,
  Cloud,
  Cpu,
  Link,
  Globe
} from 'lucide-react';
import pVideo from './pVideo';

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  // Digital Marketing, Content Strategy, Boosting & AI Research
  { name: 'TikTok & Facebook Boosting', category: 'marketing', level: 92, tag: 'Paid Growth' },
  { name: 'Content Scriptwriting & Strategy', category: 'marketing', level: 94, tag: 'Hooks & Funnels' },
  { name: 'Page & TikTok Channel Management', category: 'marketing', level: 91, tag: 'Social Media' },
  { name: 'AI Workflows & Market Research', category: 'marketing', level: 93, tag: 'AI + Insights' },
  // Video Editing (Senior CapCut)
  { name: 'CapCut (Senior Level)', category: 'video', level: 96, tag: 'Motion & Reels' },
  { name: 'Dynamic Subtitles & Kinetic Text', category: 'video', level: 94, tag: 'Retention' },
  { name: 'Commercial Ads & Promo Edits', category: 'video', level: 92, tag: 'Social Media' },
  { name: 'Keyframe Animation & Speed Ramps', category: 'video', level: 90, tag: 'VFX' },
  { name: 'Color Grading & Sound Design', category: 'video', level: 88, tag: 'Post-Prod' },
  { name: 'Split-Screen & Before/After Edits', category: 'video', level: 93, tag: 'Storytelling' },
  // Graphic Design
  { name: 'Adobe Photoshop', category: 'design', level: 92, tag: 'Design' },
  { name: 'Social Media Covers & Thumbnails', category: 'design', level: 94, tag: 'Branding' },
  // Frontend
  { name: 'React JS', category: 'frontend', level: 88, tag: 'Frontend' },
  { name: 'JavaScript ', category: 'frontend', level: 86, tag: 'Language' },
  { name: 'HTML5 & Tailwind CSS', category: 'frontend', level: 94, tag: 'Styling' },
  // Backend & Core
  { name: 'Laravel & PHP', category: 'backend', level: 50, tag: 'Backend' },
  { name: 'Node Js', category: 'backend', level: 80, tag: 'Backend' },
  { name: 'Mongo DB', category: 'backend', level: 70, tag: 'Backend' },
  { name: 'RESTful APIs & Postman', category: 'backend', level: 88, tag: 'Architecture' },
  { name: 'C / C++ / Java / C#', category: 'backend', level: 40, tag: 'CS Core' },
  { name: 'Data Structures & Algorithms', category: 'backend', level: 55, tag: 'CS Core' },
  // Database & Cloud
  { name: 'SQL Server', category: 'cloud', level: 50, tag: 'Database' },
  { name: 'Git & GitHub', category: 'cloud', level: 50, tag: 'DevOps' },
];

export const projects = [
  {
    title: 'CEO BABY GLOW | EAM SINUN',
    category: 'Video Editing',
    filterKey: 'video',
    duration: '0:58 • 9:16 Vertical',
    badge: 'Senior CapCut Edit',
    videoUrl: pVideo[0]?.video || null,
    videos: [
      {
        id: 1,
        title: 'Promote Reel',
        src: pVideo[0]?.video || null,
      },
      {
        id: 2,
        title: 'Promote Reel',
        src: pVideo[1]?.video || null,
      },
    
    ],
    description:
      'High-retention commercial video edited in CapCut featuring bold Khmer kinetic captions, custom skincare callout badges, split-screen before/after transformation cuts, and crisp audio pacing.',
    tech: ['CapCut Pro', 'Khmer Kinetic Subtitles', 'Split-Screen FX', 'Sound Design'],
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-amber-500/20',
    accent: 'text-rose-400',
    icon: Video,
    isVideoProject: true,
    scenes: [
      {
        time: '00:00 - 00:12',
        label: 'Hook & Product Spotlight',
        caption: 'ផលិតផលល្អប្រើបានគ្រប់ប្រភេទស្បែក ✨',
        visualNote: 'Studio mic presenter + floating skincare badges & purple curtain backdrop',
        gradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
      },
      {
        time: '00:13 - 00:34',
        label: 'Video Editing Showcase',
        caption: 'បន្តឹងស្បែកមុខ បំបាត់ស្នាមជ្រួញ ឃើញលទ្ធផលភ្លាមៗ',
        visualNote: 'In-clinic treatment B-roll with animated gold & white lower-thirds',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
      },
      {
        time: '00:35 - 00:58',
        label: 'Before / After Split Comparison & CTA',
        caption: 'បញ្ចុះតម្លៃពិសេស 50% នៅ Jeerina Klinik!',
        visualNote: 'Dynamic vertical split-screen comparison + promo CTA pop-up',
        gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      },
    ],
  },
  {
    title: 'THE JEERINA CLINIK',
    category: 'Video Editing',
    filterKey: 'video',
    duration: '0:58 • 9:16 Vertical',
    badge: 'Senior CapCut Edit',
    videoUrl: pVideo[0]?.video || null,
    videos: [
      {
        id: 3,
        title: 'Promote Reel',
        src: pVideo[2]?.video || null,
      },
      {
        id: 4,
        title: 'Promote Reel',
        src: pVideo[3]?.video || null,
      },
    
    ],
    description:
      'High-retention commercial video edited in CapCut featuring bold Khmer kinetic captions, custom skincare callout badges, split-screen before/after transformation cuts, and crisp audio pacing.',
    tech: ['CapCut Pro', 'Khmer Kinetic Subtitles', 'Split-Screen FX', 'Sound Design'],
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-amber-500/20',
    accent: 'text-rose-400',
    icon: Video,
    isVideoProject: true,
    scenes: [
      {
        time: '00:00 - 00:12',
        label: 'Hook & Product Spotlight',
        caption: 'ផលិតផលល្អប្រើបានគ្រប់ប្រភេទស្បែក ✨',
        visualNote: 'Studio mic presenter + floating skincare badges & purple curtain backdrop',
        gradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
      },
      {
        time: '00:13 - 00:34',
        label: 'Video Editing Showcase',
        caption: 'បន្តឹងស្បែកមុខ បំបាត់ស្នាមជ្រួញ ឃើញលទ្ធផលភ្លាមៗ',
        visualNote: 'In-clinic treatment B-roll with animated gold & white lower-thirds',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
      },
      {
        time: '00:35 - 00:58',
        label: 'Before / After Split Comparison & CTA',
        caption: 'បញ្ចុះតម្លៃពិសេស 50% នៅ Jeerina Klinik!',
        visualNote: 'Dynamic vertical split-screen comparison + promo CTA pop-up',
        gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      },
    ],
  },
  {
    title: 'BUN PARK | CEO WEREADS',
    category: 'Video Editing',
    filterKey: 'video',
    duration: '0:58 • 9:16 Vertical',
    badge: 'Senior CapCut Edit',
    videoUrl: pVideo[0]?.video || null,
    videos: [
      {
        id: 5,
        title: 'Promote Reel',
        src: pVideo[4]?.video || null,
      },
      {
        id: 6,
        title: 'Promote Reel',
        src: pVideo[5]?.video || null,
      },
    
    ],
    description:
      'High-retention commercial video edited in CapCut featuring bold Khmer kinetic captions, custom skincare callout badges, split-screen before/after transformation cuts, and crisp audio pacing.',
    tech: ['CapCut Pro', 'Khmer Kinetic Subtitles', 'Split-Screen FX', 'Sound Design'],
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-amber-500/20',
    accent: 'text-rose-400',
    icon: Video,
    isVideoProject: true,
    scenes: [
      {
        time: '00:00 - 00:12',
        label: 'Hook & Product Spotlight',
        caption: 'ផលិតផលល្អប្រើបានគ្រប់ប្រភេទស្បែក ✨',
        visualNote: 'Studio mic presenter + floating skincare badges & purple curtain backdrop',
        gradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
      },
      {
        time: '00:13 - 00:34',
        label: 'Video Editing Showcase',
        caption: 'បន្តឹងស្បែកមុខ បំបាត់ស្នាមជ្រួញ ឃើញលទ្ធផលភ្លាមៗ',
        visualNote: 'In-clinic treatment B-roll with animated gold & white lower-thirds',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
      },
      {
        time: '00:35 - 00:58',
        label: 'Before / After Split Comparison & CTA',
        caption: 'បញ្ចុះតម្លៃពិសេស 50% នៅ Jeerina Klinik!',
        visualNote: 'Dynamic vertical split-screen comparison + promo CTA pop-up',
        gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      },
    ],
  },
  {
    title: 'ហ៊ាសិទ្ធ​ | SDACH ANGKAM',
    category: 'Video Editing',
    filterKey: 'video',
    duration: '0:58 • 9:16 Vertical',
    badge: 'Senior CapCut Edit',
    videoUrl: pVideo[0]?.video || null,
    videos: [
      {
        id: 7,
        title: 'Promote Reel',
        src: pVideo[6]?.video || null,
      },
      {
        id: 8,
        title: 'Promote Reel',
        src: pVideo[7]?.video || null,
      },
      {
        id: 9,
        title: 'Promote Reel',
        src: pVideo[8]?.video || null,
      },
    
    
    ],
    description:
      'High-retention commercial video edited in CapCut featuring bold Khmer kinetic captions, custom skincare callout badges, split-screen before/after transformation cuts, and crisp audio pacing.',
    tech: ['CapCut Pro', 'Khmer Kinetic Subtitles', 'Split-Screen FX', 'Sound Design'],
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-amber-500/20',
    accent: 'text-rose-400',
    icon: Video,
    isVideoProject: true,
    scenes: [
      {
        time: '00:00 - 00:12',
        label: 'Hook & Product Spotlight',
        caption: 'ផលិតផលល្អប្រើបានគ្រប់ប្រភេទស្បែក ✨',
        visualNote: 'Studio mic presenter + floating skincare badges & purple curtain backdrop',
        gradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
      },
      {
        time: '00:13 - 00:34',
        label: 'Video Editing Showcase',
        caption: 'បន្តឹងស្បែកមុខ បំបាត់ស្នាមជ្រួញ ឃើញលទ្ធផលភ្លាមៗ',
        visualNote: 'In-clinic treatment B-roll with animated gold & white lower-thirds',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
      },
      {
        time: '00:35 - 00:58',
        label: 'Before / After Split Comparison & CTA',
        caption: 'បញ្ចុះតម្លៃពិសេស 50% នៅ Jeerina Klinik!',
        visualNote: 'Dynamic vertical split-screen comparison + promo CTA pop-up',
        gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      },
    ],
  },
  {
    title: 'ROSE | BEAUTY',
    category: 'Video Editing',
    filterKey: 'video',
    duration: '0:58 • 9:16 Vertical',
    badge: 'Senior CapCut Edit',
    videoUrl: pVideo[0]?.video || null,
    videos: [
      {
        id: 10,
        title: 'Promote Reel',
        src: pVideo[9]?.video || null,
      },
      {
        id: 11,
        title: 'Promote Reel',
        src: pVideo[10]?.video || null,
      },
     
    
    
    ],
    description:
      'High-retention commercial video edited in CapCut featuring bold Khmer kinetic captions, custom skincare callout badges, split-screen before/after transformation cuts, and crisp audio pacing.',
    tech: ['CapCut Pro', 'Khmer Kinetic Subtitles', 'Split-Screen FX', 'Sound Design'],
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-amber-500/20',
    accent: 'text-rose-400',
    icon: Video,
    isVideoProject: true,
    scenes: [
      {
        time: '00:00 - 00:12',
        label: 'Hook & Product Spotlight',
        caption: 'ផលិតផលល្អប្រើបានគ្រប់ប្រភេទស្បែក ✨',
        visualNote: 'Studio mic presenter + floating skincare badges & purple curtain backdrop',
        gradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
      },
      {
        time: '00:13 - 00:34',
        label: 'Video Editing Showcase',
        caption: 'បន្តឹងស្បែកមុខ បំបាត់ស្នាមជ្រួញ ឃើញលទ្ធផលភ្លាមៗ',
        visualNote: 'In-clinic treatment B-roll with animated gold & white lower-thirds',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
      },
      {
        time: '00:35 - 00:58',
        label: 'Before / After Split Comparison & CTA',
        caption: 'បញ្ចុះតម្លៃពិសេស 50% នៅ Jeerina Klinik!',
        visualNote: 'Dynamic vertical split-screen comparison + promo CTA pop-up',
        gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      },
    ],
  },
  {
    title: 'Dc. Boost | CLINIC',
    category: 'Video Editing',
    filterKey: 'video',
    duration: '0:58 • 9:16 Vertical',
    badge: 'Senior CapCut Edit',
    videoUrl: pVideo[0]?.video || null,
    videos: [
      {
        id: 12,
        title: 'Promote Reel',
        src: pVideo[11]?.video || null,
      },
      {
        id: 13,
        title: 'Promote Reel',
        src: pVideo[12]?.video || null,
      },
     
    
    
    ],
    description:
      'High-retention commercial video edited in CapCut featuring bold Khmer kinetic captions, custom skincare callout badges, split-screen before/after transformation cuts, and crisp audio pacing.',
    tech: ['CapCut Pro', 'Khmer Kinetic Subtitles', 'Split-Screen FX', 'Sound Design'],
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-amber-500/20',
    accent: 'text-rose-400',
    icon: Video,
    isVideoProject: true,
    scenes: [
      {
        time: '00:00 - 00:12',
        label: 'Hook & Product Spotlight',
        caption: 'ផលិតផលល្អប្រើបានគ្រប់ប្រភេទស្បែក ✨',
        visualNote: 'Studio mic presenter + floating skincare badges & purple curtain backdrop',
        gradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
      },
      {
        time: '00:13 - 00:34',
        label: 'Video Editing Showcase',
        caption: 'បន្តឹងស្បែកមុខ បំបាត់ស្នាមជ្រួញ ឃើញលទ្ធផលភ្លាមៗ',
        visualNote: 'In-clinic treatment B-roll with animated gold & white lower-thirds',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
      },
      {
        time: '00:35 - 00:58',
        label: 'Before / After Split Comparison & CTA',
        caption: 'បញ្ចុះតម្លៃពិសេស 50% នៅ Jeerina Klinik!',
        visualNote: 'Dynamic vertical split-screen comparison + promo CTA pop-up',
        gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      },
    ],
  },
  {
    title: 'Khouch Kimleang | FASHION SHOP',
    category: 'Video Editing',
    filterKey: 'video',
    duration: '0:58 • 9:16 Vertical',
    badge: 'Senior CapCut Edit',
    videoUrl: pVideo[0]?.video || null,
    videos: [
      {
        id: 14,
        title: 'Promote Reel',
        src: pVideo[13]?.video || null,
      },
      {
        id: 15,
        title: 'Promote Reel',
        src: pVideo[14]?.video || null,
      },

    ],
    description:
      'High-retention commercial video edited in CapCut featuring bold Khmer kinetic captions, custom skincare callout badges, split-screen before/after transformation cuts, and crisp audio pacing.',
    tech: ['CapCut Pro', 'Khmer Kinetic Subtitles', 'Split-Screen FX', 'Sound Design'],
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-amber-500/20',
    accent: 'text-rose-400',
    icon: Video,
    isVideoProject: true,
    scenes: [
      {
        time: '00:00 - 00:12',
        label: 'Hook & Product Spotlight',
        caption: 'ផលិតផលល្អប្រើបានគ្រប់ប្រភេទស្បែក ✨',
        visualNote: 'Studio mic presenter + floating skincare badges & purple curtain backdrop',
        gradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
      },
      {
        time: '00:13 - 00:34',
        label: 'Video Editing Showcase',
        caption: 'បន្តឹងស្បែកមុខ បំបាត់ស្នាមជ្រួញ ឃើញលទ្ធផលភ្លាមៗ',
        visualNote: 'In-clinic treatment B-roll with animated gold & white lower-thirds',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
      },
      {
        time: '00:35 - 00:58',
        label: 'Before / After Split Comparison & CTA',
        caption: 'បញ្ចុះតម្លៃពិសេស 50% នៅ Jeerina Klinik!',
        visualNote: 'Dynamic vertical split-screen comparison + promo CTA pop-up',
        gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      },
    ],
  },
{
    title: 'CEO SAKURA WHITE CARE',
    category: 'Video Editing',
    filterKey: 'video',
    duration: '0:58 • 9:16 Vertical',
    badge: 'Senior CapCut Edit',
    videoUrl: pVideo[0]?.video || null,
    videos: [
      {
        id: 16,
        title: 'Promote Reel',
        src: pVideo[15]?.video || null,
      },
      {
        id: 17,
        title: 'Promote Reel',
        src: pVideo[16]?.video || null,
      },
    ],
    description:
      'High-retention commercial video edited in CapCut featuring bold Khmer kinetic captions, custom skincare callout badges, split-screen before/after transformation cuts, and crisp audio pacing.',
    tech: ['CapCut Pro', 'Khmer Kinetic Subtitles', 'Split-Screen FX', 'Sound Design'],
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-amber-500/20',
    accent: 'text-rose-400',
    icon: Video,
    isVideoProject: true,
    scenes: [
      {
        time: '00:00 - 00:12',
        label: 'Hook & Product Spotlight',
        caption: 'ផលិតផលល្អប្រើបានគ្រប់ប្រភេទស្បែក ✨',
        visualNote: 'Studio mic presenter + floating skincare badges & purple curtain backdrop',
        gradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
      },
      {
        time: '00:13 - 00:34',
        label: 'Video Editing Showcase',
        caption: 'បន្តឹងស្បែកមុខ បំបាត់ស្នាមជ្រួញ ឃើញលទ្ធផលភ្លាមៗ',
        visualNote: 'In-clinic treatment B-roll with animated gold & white lower-thirds',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
      },
      {
        time: '00:35 - 00:58',
        label: 'Before / After Split Comparison & CTA',
        caption: 'បញ្ចុះតម្លៃពិសេស 50% នៅ Jeerina Klinik!',
        visualNote: 'Dynamic vertical split-screen comparison + promo CTA pop-up',
        gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      },
    ],
  },
{
    title: 'VECTOR BRAND',
    category: 'Video Editing',
    filterKey: 'video',
    duration: '0:58 • 9:16 Vertical',
    badge: 'Senior CapCut Edit',
    videoUrl: pVideo[0]?.video || null,
    videos: [
      {
        id: 18,
        title: 'Promote Reel',
        src: pVideo[17]?.video || null,
      },
      {
        id: 19,
        title: 'Promote Reel',
        src: pVideo[18]?.video || null,
      },
    ],
    description:
      'High-retention commercial video edited in CapCut featuring bold Khmer kinetic captions, custom skincare callout badges, split-screen before/after transformation cuts, and crisp audio pacing.',
    tech: ['CapCut Pro', 'Khmer Kinetic Subtitles', 'Split-Screen FX', 'Sound Design'],
    gradient: 'from-rose-500/25 via-fuchsia-500/15 to-amber-500/20',
    accent: 'text-rose-400',
    icon: Video,
    isVideoProject: true,
    scenes: [
      {
        time: '00:00 - 00:12',
        label: 'Hook & Product Spotlight',
        caption: 'ផលិតផលល្អប្រើបានគ្រប់ប្រភេទស្បែក ✨',
        visualNote: 'Studio mic presenter + floating skincare badges & purple curtain backdrop',
        gradient: 'from-violet-600 via-fuchsia-600 to-rose-500',
      },
      {
        time: '00:13 - 00:34',
        label: 'Video Editing Showcase',
        caption: 'បន្តឹងស្បែកមុខ បំបាត់ស្នាមជ្រួញ ឃើញលទ្ធផលភ្លាមៗ',
        visualNote: 'In-clinic treatment B-roll with animated gold & white lower-thirds',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
      },
      {
        time: '00:35 - 00:58',
        label: 'Before / After Split Comparison & CTA',
        caption: 'បញ្ចុះតម្លៃពិសេស 50% នៅ Jeerina Klinik!',
        visualNote: 'Dynamic vertical split-screen comparison + promo CTA pop-up',
        gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      },
    ],
  },








  {
    title: 'Creator Promo Cover — "ចង់ក្លាយជាអ្នកប្រម៉ូត"',
    category: 'Graphic Design & Thumbnail',
    filterKey: 'design',
    duration: '1080 × 1920 • Cover Art',
    badge: 'Photoshop + CapCut',
   
    description:
      'High-impact vertical cover artwork and social media promo visual combining bold 3D-extruded Khmer typography, vibrant studio rim lighting, and clean product placement.',
    tech: ['Adobe Photoshop', 'Khmer Typography', 'Color Grading', 'Social Branding'],
    gradient: 'from-violet-500/25 via-purple-500/15 to-yellow-500/20',
    accent: 'text-violet-400',
    icon: Palette,
    isVideoProject: false,
  },
  {
    title: 'Full-Stack E-Commerce System',
    category: 'Web Development',
    filterKey: 'web',
    description:
      'Complete online shopping platform featuring multi-level product categories, dynamic catalog filtering, shopping cart state management, and streamlined checkout workflows.',
    tech: ['Laravel', 'MySQL', 'HTML/CSS', 'JavaScript'],
    gradient: 'from-cyan-500/20 via-blue-500/10 to-indigo-500/20',
    accent: 'text-cyan-400',
    icon: Layers,
    isVideoProject: false,
  },
  {
    title: 'RESTful Auth API Service',
    category: 'Backend Architecture',
    filterKey: 'web',
    description:
      'Secure token-based authentication API engineered with Laravel middleware, request lifecycle validation, role-based access control, and full Postman test suites.',
    tech: ['Laravel', 'REST API', 'Postman', 'Middleware'],
    gradient: 'from-fuchsia-500/20 via-pink-500/10 to-rose-500/20',
    accent: 'text-fuchsia-400',
    icon: Server,
    isVideoProject: false,
  },
  {
    title: 'Enterprise CRUD Management App',
    category: 'Database & Web App',
    filterKey: 'web',
    description:
      'Scalable data management system implementing OOP principles, structured error handling, file uploads, and optimized relational queries with Laravel & MySQL.',
    tech: ['PHP', 'Laravel', 'MySQL', 'OOP'],
    gradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    accent: 'text-emerald-400',
    icon: Database,
    isVideoProject: false,
  },
 {
  id: 'ninetynine-company-portfolio',
  title: 'Ninety Nine Company Website Portfolio',
  category: 'Static Website',
  filterKey: 'web',
  description:
    'Built for an agency company to showcase services, capabilities, and information about digital marketing.',
  tech: ['React JS', 'Tailwind CSS', 'Translate EN, KH', 'JavaScript'],
  gradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
  accent: 'text-emerald-400',
  icon: Globe,
  url: 'https://www.ninetynine-media.com/',
},
{
  id: 'e6-project-ecommerce',
  title: 'E6 Project E-Commerce Web App',
  category: 'Web Application',
  filterKey: 'web',
  description:
    'Web storefront and agency showcase built with React, Tailwind CSS, JavaScript, and user authentication.',
  tech: ['React JS', 'Tailwind CSS', 'Node JS', 'JavaScript' , 'Mongo DB', 'Cloudinary' , 'Render Deploy' , 'KHQE Payment' ],
  gradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
  accent: 'text-emerald-400',
  icon: Globe,
  url: 'https://e6-project-ecommerce.vercel.app/',
  isVideoProject: false,
},
{
  id: 'thana-beauty-spa',
  title: 'Thana Beauty Spa Website',
  category: 'Web Development',
  filterKey: 'web',
  description:
    'Modern beauty and wellness spa website showcasing skincare treatments, service packages, brand aesthetics, and direct client booking inquiries.',
  tech: ['React JS', 'Tailwind CSS', 'Responsive UI', 'JavaScript' , 'Node JS' ,'Mongo DB', 'Cloudinary' , 'Render Deploy'],
  gradient: 'from-rose-500/20 via-pink-500/10 to-amber-500/20',
  accent: 'text-rose-400',
  icon: Globe,
  url: 'https://www.thanabeautyspa.com/',
  isVideoProject: false,
}
];

export const certifications = [
  {
    title: 'AWS Academy Cloud Architecting',
    issuer: 'Amazon Web Services (AWS)',
    icon: Cloud,
    color: 'from-amber-400 to-orange-500',
  },
  {
    title: 'AWS Academy Machine Learning Foundations',
    issuer: 'Amazon Web Services (AWS)',
    icon: Cpu,
    color: 'from-violet-400 to-fuchsia-500',
  },
  {
    title: 'AWS Academy Data Engineering',
    issuer: 'Amazon Web Services (AWS)',
    icon: Database,
    color: 'from-cyan-400 to-blue-500',
  },
];
