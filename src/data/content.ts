// All copy lives here. Edit text in this file; pages read from it.
export const services = [
  { key: "web", id: "web-dev", image: "/web-design.jpeg", name: "Website Development", subtitle: "Beautiful, Fast, Conversion-Focused",
    short: "Fast, responsive, and conversion-optimized websites that elevate your brand.",
    text: "We craft stunning, responsive websites that not only look amazing but convert visitors into customers. Every pixel is purposeful.",
    features: ["Responsive design for all devices", "Lightning-fast performance optimization", "SEO-friendly architecture", "E-commerce integration", "CMS & content management", "Advanced analytics setup"],
    why: ["Custom-built solutions tailored to your business needs", "Fast-loading pages that keep visitors engaged", "Mobile-optimized for today's on-the-go users", "Built with conversions in mind from day one"],
    benefits: ["Increased conversion rates", "Improved user experience", "Better search rankings", "Reduced bounce rates"] },
  { key: "seo", id: "seo", image: "/SEO-optimization.jpeg", name: "Search Engine Optimization", subtitle: "Dominate Search Rankings",
    short: "Strategic SEO to rank higher, drive organic traffic, and dominate search results.",
    text: "Our data-driven SEO strategies get your website ranking higher, driving organic traffic and sustainable growth for years to come.",
    features: ["Comprehensive SEO audits", "Keyword research & strategy", "On-page optimization", "Technical SEO improvements", "Link building & backlink strategy", "Monthly performance reports"],
    why: ["Strategic keyword targeting that brings real customers", "Proven methodology backed by industry best practices", "Transparent reporting to track your progress", "Long-term sustainable organic growth strategy"],
    benefits: ["More organic traffic", "Higher search rankings", "Long-term visibility", "Cost-effective leads"] },
  { key: "social", id: "social", image: "/social-media.jpeg", name: "Social Media Marketing", subtitle: "Build Communities, Drive Engagement",
    short: "Engaging content and strategies that build communities and drive engagement.",
    text: "Strategic social media campaigns that build loyal communities, increase brand awareness, and drive meaningful engagement across all platforms.",
    features: ["Social media strategy development", "Content calendar creation", "Engaging post creation", "Community management", "Paid social advertising", "Performance tracking & optimization"],
    why: ["Authentic engagement that builds brand loyalty", "Data-driven campaigns that deliver real ROI", "Creative content that stands out in crowded feeds", "Community building that turns followers into advocates"],
    benefits: ["Increased brand awareness", "Engaged audience growth", "Higher conversion rates", "Community loyalty"] },
  { key: "brand", id: "personal-branding", image: "/personal-branding.jpeg", name: "Personal Branding", subtitle: "Transform Your Authority",
    short: "Transform your social presence into a powerful personal brand that builds authority and drives growth.",
    text: "We help founders, CEOs, consultants, and professionals transform their social presence into powerful personal brands that build authority and drive growth.",
    features: ["Brand Strategy & Positioning", "Profile Optimization", "Content Creation & Ghostwriting", "Visual Branding", "Growth Strategy", "Analytics & Reporting"],
    why: ["Strategy-first approach", "Professional ghostwriting", "Strong design support", "Growth-focused execution"],
    benefits: ["Build authority", "Increase visibility", "Attract opportunities", "Grow network"] },
] as const

export type Case = { id: string; category: string; name: string; description: string; image: string; url: string; services: string[]; challenge: string; did: string[]; outcome: string }
export const cases: Case[] = [
  { id: "engineering", category: "Engineering", name: "Anginerate Projects", image: "/clients/anginerate-projects-showcase.jpg", url: "https://anginerate.com/", services: ["Website", "Social Media Marketing"],
    description: "A project-focused digital presence showcasing Engineering excellence across the refining value chain and Anginerate Projects’ EPC expertise.",
    challenge: "Anginerate Projects had no digital presence at all: no website and no social channels for prospects to find.",
    did: ["Designed and built the company's website around its refining and EPC expertise", "Set the site up to bring in leads", "Took over the company's social media management"],
    outcome: "The website now generates leads for Anginerate Projects, and we continue to manage its social media." },
  { id: "healthcare", category: "Healthcare", name: "Holistic Heart Care", image: "/clients/holistic-heart-care-showcase.jpg", url: "https://holisticheartcare.in/", services: ["Website"],
    description: "A clear, patient-first website introducing Dr. Dhaval A. Doshi’s cardiac care, preventive health guidance, diagnostics, and rehabilitation services.",
    challenge: "Few people knew about Dr. Dhaval A. Doshi, and patients had little way to find his practice online.",
    did: ["Built a patient-first website covering cardiac care, preventive guidance, diagnostics and rehabilitation", "Spread awareness of the doctor", "Made the practice easier to find online"],
    outcome: "The doctor became better known to people, and more patients could reach the practice." },
  { id: "hr-consulting", category: "HR Consulting", name: "SG Consultants", image: "/clients/sg-consultants-showcase.jpg", url: "https://www.consultsg.com/", services: ["Website", "Social Media Marketing"],
    description: "A professional digital presence for HR and Engineering solutions, connecting project teams with recruitment, workforce, and HR advisory expertise.",
    challenge: "SG Consultants is a newly launched HR and engineering firm. It needed to look established from its first day.",
    did: ["Built the firm's digital presence from scratch", "Designed a professional website for HR and Engineering solutions", "Set up social media marketing"],
    outcome: "The firm opened with a complete online presence already in place." },
]

export const pillars = [
  { t: "Strategic Innovation", d: "We combine deep industry knowledge with cutting-edge digital strategies to create meaningful growth for your business." },
  { t: "Integrated Execution", d: "All digital touchpoints work together seamlessly to strengthen your overall brand presence and drive results." },
  { t: "Partnership Model", d: "We work as an extension of your team with transparent communication and shared accountability for success." },
]
export const whyUs = [
  "We understand your business model, target audience, and competitive landscape before recommending solutions.",
  "Our strategies are purpose-driven, data-informed, scalable by design, and focused on measurable impact.",
  "We continuously monitor performance and optimize to improve outcomes and ROI with every iteration.",
  "Transparent communication, realistic expectations, and shared accountability form the foundation of our partnerships.",
  "We don't just report numbers—we explain what they mean and how they impact your business.",
]
export const approach = [
  { t: "Understanding Before Execution", d: "Every successful strategy begins with clarity.", list: ["Your business model and revenue drivers", "Your target audience and buyer behaviour", "Your market positioning and competitive landscape", "Your short-term goals and long-term vision"], note: "This phase ensures we are solving the right problems, not just executing tasks." },
  { t: "Strategy Built Around Business Objectives", d: "We don't believe in pre-packaged marketing plans.", list: ["Purpose-driven strategies", "Data-informed decisions", "Scalable by design", "Focused on measurable impact"], note: "Based on insights gathered, we develop a custom digital growth strategy aligned with your specific objectives." },
  { t: "Integrated Digital Execution", d: "Execution is where strategy comes to life.", list: ["Websites designed for experience, performance, and conversion", "SEO implemented for long-term organic growth", "Social media positioned to build trust, recall, and engagement"], note: "This integrated approach creates consistency across platforms and strengthens your overall brand presence." },
  { t: "Performance Tracking & Continuous Optimisation", d: "Digital growth is never static.", list: ["Identify what's working and scale it", "Address gaps and inefficiencies early", "Adapt to market and algorithm changes", "Improve ROI with every iteration"], note: "Our focus remains on progress, not perfection." },
  { t: "Partnership, Not Just Service Delivery", d: "We work as an extension of your team.", list: ["Transparent communication", "Realistic expectations", "Shared accountability", "Regular strategic reviews"], note: "Because growth works best when both sides move in the same direction." },
]
export const process = [
  { t: "Discovery & Analysis", d: "We dive deep to understand your business goals, target audience, competitive landscape, and current challenges to build a solid foundation." },
  { t: "Strategic Planning", d: "We develop a customized roadmap with clear milestones and KPIs tailored specifically to your business objectives and growth targets." },
  { t: "Expert Execution", d: "Our skilled team brings your strategy to life with precision, creativity, and attention to detail across every channel and touchpoint." },
  { t: "Continuous Optimization", d: "We monitor performance in real-time, analyze results, and continuously optimize to maximize ROI and ensure long-term success." },
]
export const trust = [
  { t: "Data-Driven", d: "Every decision backed by metrics and analytics" },
  { t: "Client-Focused", d: "Your success is our only measure of success" },
  { t: "Transparent", d: "Clear communication and honest reporting" },
]
export const careers = {
  why: [
    { t: "Meaningful Work", d: "Every project directly impacts real business growth. You'll see the tangible results of your work." },
    { t: "Close-Knit Team", d: "Work directly with founders who are invested in your growth and success from day one." },
    { t: "Growth Opportunities", d: "In a startup, there's real opportunity to wear multiple hats and develop diverse skill sets." },
  ],
  roles: [
    { t: "Digital Marketing Specialist", meta: "Full-time • Remote-friendly", d: "We're looking for a passionate digital marketer who can help us grow our client base and deliver exceptional results across SEO, social media, and content strategy." },
    { t: "Web Developer", meta: "Full-time • Remote-friendly", d: "Join our team to build stunning, high-performance websites that drive conversions. We're looking for a developer skilled in modern web technologies and UX principles." },
  ],
  culture: [
    { t: "Excellence & Integrity", d: "We maintain the highest standards in our work and our relationships with clients and team members." },
    { t: "Continuous Learning", d: "Digital marketing evolves constantly. We invest in tools, training, and knowledge to stay ahead." },
    { t: "Collaborative Spirit", d: "We succeed together. Teamwork, shared accountability, and open communication are core to our success." },
  ],
}
export const faqs = [
  { q: "Why choose a startup agency over an established one?", a: "You get direct access to the founders, personalized service, full attention to your project, and a team genuinely invested in your success. Plus, startup pricing with enterprise-level expertise." },
  { q: "What's your typical project timeline?", a: "Timeline varies by scope. Website development typically takes 4-8 weeks, SEO strategies show results in 2-3 months, and social campaigns can start producing results within 4-6 weeks." },
  { q: "Do you offer ongoing support after project completion?", a: "Absolutely. We provide maintenance and support packages, and many clients opt for our retainer programs for continuous optimization and growth." },
  { q: "How do you measure success?", a: "We establish clear KPIs before starting any project and track metrics like organic traffic, conversion rates, engagement, rankings, and ROI through detailed monthly reports." },
]