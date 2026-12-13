// English copy for the product landing page (/en). Same shape as app/data/product.ts.
import type { product as id } from '../product'
import { BarChart3, BookOpenCheck, ShieldCheck, Smartphone, Users, Zap } from '@lucide/vue'

export const product: typeof id = {
  name: 'SIAKAD',
  seo: {
    title: 'Academic Information System',
    description: 'From course registration to transcripts: one app for students, lecturers and study program staff.',
  },
  links: [
    { label: 'Features', href: '#fitur' },
    { label: 'Pricing', href: '#harga' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#kontak' },
  ],
  login: { label: 'Sign in', href: '#' },
  menu: { open: 'Open menu', close: 'Close menu' },
  hero: {
    badge: 'Odd Semester 2026/2027',
    title: 'An academic system that works for the whole campus',
    description: 'From course registration to transcripts: one app for students, lecturers and study program staff.',
    primary: { label: 'Get started', href: '#kontak' },
    secondary: { label: 'See features', href: '#fitur' },
  },
  stats: [
    { value: '4,200+', label: 'Students' },
    { value: '180+', label: 'Lecturers' },
    { value: '24', label: 'Study programs' },
    { value: '99.9%', label: 'Uptime' },
  ],
  features: [
    { title: 'Online course registration', description: 'Students register for courses; academic advisors approve from anywhere.', icon: BookOpenCheck },
    { title: 'Outcome-based grading', description: 'Grades link to learning outcomes (CPL and CPMK) automatically.', icon: BarChart3 },
    { title: 'Role-based access', description: 'Admins, heads of program, lecturers, students: each sees what they need.', icon: ShieldCheck },
    { title: 'Mobile friendly', description: 'Every page is comfortable on a small screen.', icon: Smartphone },
    { title: 'Lecturer collaboration', description: 'Write course plans and exams together with the teaching team.', icon: Users },
    { title: 'Fast', description: 'Built with Nuxt and careful caching.', icon: Zap },
  ],
  featuresHeading: { eyebrow: 'Features', title: 'Everything academic in one place' },
  testimonialsTitle: 'What they say',
  testimonials: [
    { quote: 'Course approval used to take a week; now it is done in two days.', name: 'Dr. Siti Aminah', role: 'Head of Accounting' },
    { quote: 'Grades link straight to learning outcomes, so accreditation reports are easy.', name: 'Rizky Pratama, M.Kom.', role: 'Informatics Lecturer' },
    { quote: 'I can check my schedule and grades from my phone any time.', name: 'Aisyah Putri', role: 'Management Student' },
  ],
  plansTitle: 'Implementation plans',
  popularLabel: 'Popular',
  plans: [
    { name: 'Basic', price: 'Free', description: 'For small units', features: ['Registration & schedules', '1 study program'], cta: { label: 'Choose', href: '#kontak' } },
    { name: 'Faculty', price: 'Rp5M', period: 'month', description: 'Most popular', features: ['Everything in Basic', 'Outcome-based grading', 'Up to 8 programs'], cta: { label: 'Choose', href: '#kontak' }, highlighted: true },
    { name: 'University', price: 'Contact us', description: 'Full scale', features: ['Every feature', 'SSO & PDDikti integration', 'Priority support'], cta: { label: 'Contact us', href: '#kontak' } },
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    { question: 'Can I sign in with my campus account?', answer: 'Yes, through UNU SSO.' },
    { question: 'Can data be exported?', answer: 'Every table exports to Excel and PDF.' },
    { question: 'What if I forget my password?', answer: 'Use the Forgot password link on the sign-in page.' },
  ],
  cta: { title: 'Ready to move your academic processes into one app?', description: 'Our team helps migrate data from your old system.', primary: { label: 'Book a demo', href: '#kontak' } },
  contactToast: { sent: 'Message sent. We will reply by email.', failed: 'The message could not be sent, please try again.' },
  contact: {
    title: 'Contact us',
    labels: { name: 'Name', email: 'Email', message: 'Message', submit: 'Send message' },
    email: 'tik@unu-jogja.ac.id', phone: '(0274) 123456', address: 'Jl. Ringroad Barat, Gamping, Sleman, Yogyakarta',
  },
  footer: {
    description: 'The Academic Information System of Universitas Nahdlatul Ulama Yogyakarta.',
    columns: [
      { title: 'Product', links: [{ label: 'Features', href: '#fitur' }, { label: 'Pricing', href: '#harga' }] },
      { title: 'Help', links: [{ label: 'FAQ', href: '#faq' }, { label: 'Contact', href: '#kontak' }] },
      { title: 'Campus', links: [{ label: 'Admissions page', href: '/en/kampus' }, { label: 'unu-jogja.ac.id', href: 'https://unu-jogja.ac.id' }] },
    ],
  },
}
