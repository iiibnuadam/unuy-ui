// English copy for the campus / admissions page (/en/kampus). Same shape as app/data/campus.ts.
import type { campus as id } from '../campus'
import { Briefcase, Globe2, GraduationCap, Lightbulb, Mail, MapPin, Phone, Rocket, Users } from '@lucide/vue'
import { img } from '../campus'

export const campus: typeof id = {
  seo: {
    title: 'Admissions',
    description: 'A degree that prepares your career from the first semester. Apply to UNU Yogyakarta.',
  },
  login: { label: 'Sign in', href: '#' },
  menu: { open: 'Open menu', close: 'Close menu' },
  register: { label: 'Apply', href: '#' },
  hero: {
    badge: 'Wave 1 admissions are open',
    title: 'A degree that prepares your career from the first semester',
    description: 'Professional Hub & Future Oriented University. Learn from practitioners, connect with industry, be job-ready when you graduate.',
    primary: { label: 'Apply now', href: '#' },
    secondary: { label: 'See study programs', href: '#prodi' },
  },
  sections: {
    why: { title: 'Why study at UNU Yogyakarta?', description: 'Real preparation, from industry-based learning to a global network.' },
    gallery: { title: 'The best campus to grow and innovate' },
    fees: { title: 'Quality education, affordable fees', description: 'High-quality education at a sensible cost.' },
    scholarships: { title: 'Study with a scholarship' },
    quotes: { title: 'Alumni stories after graduation' },
  },
  footer: {
    tagline: ['Professional Hub & Future Oriented University.', 'Ranked 375th in the world by WURI.'],
    note: 'Admissions 2026',
    contactTitle: 'Contact',
    copyright: '© 2026 UNU Yogyakarta. All rights reserved.',
  },
  stickyCta: { text: 'Wave 1 admissions close on 31 March', cta: { label: 'Apply now', href: '#' } },
  whatsapp: { phone: '6281200000000', message: 'Hello, I would like to ask about admissions.' },
  links: [
    { label: 'Study Programs', href: '#prodi' },
    { label: 'Fees', href: '#biaya' },
    { label: 'Scholarships', href: '#beasiswa' },
    { label: 'Testimonials', href: '#testimoni' },
  ],
  why: [
    { title: 'Industry-based curriculum', description: 'Courses are designed with industry partners, so what you learn is put to use right away.', icon: Briefcase },
    { title: 'Global network', description: 'Partnerships with universities and companies in more than 20 countries.', icon: Globe2 },
    { title: 'Practitioner lecturers', description: 'Learn from lecturers who are active in industry and research.', icon: Users },
    { title: 'Startup incubator', description: 'Support from business idea to first funding.', icon: Rocket },
    { title: 'Research & innovation', description: 'Student research grants every semester.', icon: Lightbulb },
    { title: 'Ranked 375th in the world', description: 'Recognized by WURI as an innovative university.', icon: GraduationCap },
  ],
  fees: [
    { title: 'Tuition from Rp 2.5 million per semester', description: 'No building fee and no hidden costs.' },
    { title: 'Pay in installments', description: 'Tuition can be split into 3 payments per semester.' },
    { title: 'Complete facilities', description: 'Laboratories, a digital library and a coworking space.' },
  ],
  requirementsLabel: 'Requirements:',
  scholarships: [
    { title: 'Merit Scholarship', badge: '100% free', subtitle: 'Report card & competition track', benefits: ['No tuition for 8 semesters', 'Monthly allowance', 'Career mentoring'], requirements: ['Report card average ≥ 85', 'Provincial competition winner'] },
    { title: 'KIP Kuliah', badge: 'Government', subtitle: 'Financial need track', benefits: ['No tuition', 'Living costs'], requirements: ['Registered in DTKS', 'Pass the selection'] },
    { title: 'Santri Scholarship', badge: '50% off', subtitle: 'Pesantren track', benefits: ['50% tuition discount', 'Religious mentoring'], requirements: ['Pesantren reference letter'] },
    { title: 'Foundation Scholarship', badge: '25% off', subtitle: 'General track', benefits: ['25% tuition discount', 'Internship program'], requirements: ['Pass the selection test'] },
  ],
  quotes: [
    { quote: 'Class projects had my portfolio ready before I graduated.', name: 'Rizky Pratama', role: 'Software Engineer at Gojek', tag: 'Informatics', avatar: 'https://i.pravatar.cc/120?img=12' },
    { quote: 'The lecturers are practitioners, so discussions always connect to the working world.', name: 'Siti Nurhaliza', role: 'Auditor at PwC', tag: 'Accounting', avatar: 'https://i.pravatar.cc/120?img=47' },
    { quote: 'The campus incubator helped my startup get its first funding.', name: 'Ahmad Fauzi', role: 'Founder of Tanikita', tag: 'Management', avatar: 'https://i.pravatar.cc/120?img=33' },
  ],
  gallery: [
    { src: img('photo-1627556704302-624286467c65', 800), alt: 'Graduation', caption: 'Graduation 2025' },
    { src: img('photo-1522202176988-66273c2fd55f', 800), alt: 'Group discussion', caption: 'Collaborative learning' },
    { src: img('photo-1524178232363-1fb2b075b655', 800), alt: 'Classroom', caption: 'Interactive classes' },
    { src: img('photo-1517486808906-6ca8b3f04846', 800), alt: 'Library', caption: 'Library' },
    { src: img('photo-1541339907198-e08756dedf3f', 800), alt: 'Campus', caption: 'Integrated campus' },
  ],
  footerColumns: [
    { title: 'Quick Links', links: [{ label: 'Home', href: '#' }, { label: 'Fees', href: '#biaya' }, { label: 'Scholarships', href: '#beasiswa' }] },
    { title: 'Study Programs', links: [{ label: 'Informatics', href: '#' }, { label: 'Accounting', href: '#' }, { label: 'Management', href: '#' }] },
  ],
  contacts: [
    { icon: Phone, text: '0812-0000-0000', href: 'tel:081200000000' },
    { icon: Mail, text: 'pmb@unu-jogja.ac.id', href: 'mailto:pmb@unu-jogja.ac.id' },
    { icon: MapPin, text: 'Jl. Ringroad Barat, Gamping, Sleman, DIY' },
  ],
}
