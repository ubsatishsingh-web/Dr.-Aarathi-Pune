/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { getChatResponse } from "./services/geminiService";
import { 
  Calendar, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Award, 
  Smile, 
  ShieldCheck, 
  ArrowRight,
  Heart,
  ChevronRight,
  Menu,
  X,
  Star,
  MessageSquare,
  Send
} from "lucide-react";
import { useState } from "react";

// Content Configuration (Replace with your own clinical details)
const CLINIC_INFO = {
  name: "DR.AARATHI'S WINNING SMILE",
  dentist: "Dr. Aarathi",
  qualification: "BDS, MDS (Orthodontics)",
  experience: "12",
  city: "Mumbai",
  area: "Andheri East",
  country: "India",
  phone: "+91 98699 09257",
  address: "Shop no. 7, Ganesh Kunj, G-wing Sterling Court, Maheshwari Nagar, Andheri East, Mumbai 400059",
  hours: "Mon - Sat: 10:00 AM - 1:30 PM, 5:00 PM - 9:00 PM | Sun: 10:00 AM - 1:00 PM",
  specialOffer: "Best Orthodontic & Dental Care in Andheri"
};

const SERVICES = [
  { id: 1, name: "Orthodontics (Braces)", desc: "Expert alignment using the latest metal, ceramic, and self-ligating braces. MDS specialized care.", icon: ShieldCheck },
  { id: 2, name: "Invisible Aligners", desc: "Straighten your teeth discreetly with clear aligners. Minimal discomfort, maximum confidence.", icon: Smile },
  { id: 3, name: "Gentle Root Canal", desc: "Advanced endodontic care to save your natural teeth with zero pain and high precision.", icon: Heart },
  { id: 4, name: "Dental Implants", desc: "Lifetime solution for missing teeth. Titanium implants that feel and look entirely natural.", icon: Award },
  { id: 5, name: "Laser Dentistry", desc: "Cutting-edge laser technology for painless gum treatments and faster healing times.", icon: ShieldCheck },
  { id: 6, name: "Pediatric Dentistry", desc: "Specialized, friendly care for children to ensure a healthy dental foundation from the start.", icon: Smile },
  { id: 7, name: "Cosmetic Makeovers", desc: "Design your perfect smile with veneers, bonding, and advanced aesthetic dentistry.", icon: Award },
  { id: 8, name: "General Dentistry", desc: "Comprehensive care from routine cleanings to complex fillings and extractions.", icon: CheckCircle2 },
];

const SERVICE_DETAILS: Record<number, {
  title: string;
  heroText: string;
  whatIs: string;
  signs: string[];
  steps: { title: string; desc: string }[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}> = {
  1: {
    title: "Dental Implants",
    heroText: "The Gold Standard for Dental Implants in Mumbai",
    whatIs: "Dental implants are sophisticated titanium posts that act as artificial tooth roots. At Dr. Aarathi's clinic in Andheri, we use advanced 3D imaging to provide a rock-solid foundation for permanent replacement teeth that look, feel, and function naturally.",
    signs: ["Single or multiple missing teeth", "Difficulty chewing or speaking", "Loose or uncomfortable dentures", "Sunken facial appearance due to bone loss"],
    steps: [
      { title: "Initial Consultation", desc: "We use 3D digital imaging to assess your jawbone health and create a bespoke treatment plan." },
      { title: "Implant Placement", desc: "A minor, painless procedure where the titanium post is gently placed into the jaw." },
      { title: "Osseointegration", desc: "The implant fuses with your jawbone over 3-6 months, creating a permanent bond." },
      { title: "Custom Crown Fitting", desc: "We place a beautiful, handcrafted ceramic tooth on the implant that matches your smile perfectly." }
    ],
    benefits: ["Restores full chewing power", "Prevents jawbone shrinkage", "Protects adjacent teeth", "Can last a lifetime with proper care", "Boosts confidence instantly"],
    faqs: [
      { q: "Is the procedure painful?", a: "Not at all. We use advanced local anesthesia and can offer sedation for nervous patients. Most report it feels no different than a standard filling." },
      { q: "How long do implants last?", a: "With good oral hygiene, dental implants can last 25 years to a lifetime." },
      { q: "Am I too old for implants?", a: "Age is rarely a factor. As long as your jawbone is healthy enough, you are a candidate." },
      { q: "What is the success rate?", a: "Our clinic maintains a success rate of over 95% for all implant procedures." },
      { q: "Do they require special care?", a: "No, you brush and floss them just like your natural teeth." }
    ]
  },
  2: {
    title: "Root Canal Treatment",
    heroText: "Gentle, Pain-Free Root Canal in Andheri",
    whatIs: "A root canal is a restorative treatment designed to save a tooth that has become severely infected or decayed. At Winning Smile, we prioritize your comfort, using ultra-fine instruments to ensure a painless experience.",
    signs: ["Severe toothache when chewing", "Prolonged sensitivity to heat or cold", "Darkening or discoloration of the tooth", "Swollen or tender gums nearby"],
    steps: [
      { title: "Gentle Numbing", desc: "We ensure the tooth and surrounding area are completely deadened using our painless injection system." },
      { title: "Pulp Removal", desc: "Dr. Aarathi carefully removes the infected nerve tissue using ultra-fine instruments." },
      { title: "Cleaning & Shaping", desc: "The internal canal is sanitized and shaped to prepare for sealing." },
      { title: "Sealing & Restoration", desc: "The tooth is filled with a biocompatible material and topped with a crown for strength." }
    ],
    faqs: [
      { q: "Why not just pull the tooth?", a: "Saving your natural tooth is always the best option for your long-term bite and facial profile." },
      { q: "Is root canal treatment scary?", a: "At our clinic, most patients find it as relaxing as a routine cleaning—some even fall asleep!" },
      { q: "How long does it take?", a: "Most root canals are completed in one or two 60-minute visits." },
      { q: "Will I need a crown after?", a: "Yes, a crown is usually necessary to protect the weakened tooth from fracturing." },
      { q: "Can an infected tooth heal on its own?", a: "Unfortunately, no. If left untreated, the infection can spread to the jawbone." }
    ],
    benefits: ["Eliminates persistent pain", "Saves your natural tooth", "Prevents spread of infection", "Restores normal biting force", "Cost-effective compared to extractions & implants"]
  },
  3: {
    title: "Braces & Invisalign",
    heroText: "Expert Orthodontics & Invisalign in Mumbai",
    whatIs: "As an MDS in Orthodontics, Dr. Aarathi specializes in aligning your teeth and bite for both health and aesthetics. We offer metal, ceramic braces, and advanced clear aligners like Invisalign for a confident smile.",
    signs: ["Crowded or overlapping teeth", "Large gaps between teeth", "Overbite or underbite issues", "Difficulty cleaning between crooked teeth"],
    steps: [
      { title: "3D Digital Scan", desc: "No messy impressions. We use high-speed scanners to create a digital model of your teeth." },
      { title: "Bespoke Planning", desc: "A custom plan shows exactly how your teeth will move week-by-week." },
      { title: "Alignment Phase", desc: "You wear your aligners or braces, coming in for quick check-ups every 6-8 weeks." },
      { title: "Retainer Fitting", desc: "Once straight, we provide custom retainers to keep your new smile perfectly in place." }
    ],
    faqs: [
      { q: "How long does treatment take?", a: "Average cases take 6-18 months, though minor corrections can be done in just 3 months." },
      { q: "Can I eat normally with Invisalign?", a: "Yes! Since the trays are removable, you can eat anything you like." },
      { q: "Are clear aligners painful?", a: "You may feel some pressure during the first day of a new tray, but it's very manageable." },
      { q: "Is it only for teenagers?", a: "Half of our orthodontic patients are adults. It's never too late for a straight smile." },
      { q: "How much does it cost?", a: "We offer flexible monthly payment plans to make your new smile affordable." }
    ],
    benefits: ["Beautifully straight teeth", "Easier at-home hygiene", "Less wear on your enamel", "Improved self-confidence", "Discreet treatment options"]
  },
  4: {
    title: "Teeth Whitening",
    heroText: "Fast, Safe Brightening in Mumbai",
    whatIs: "Professional teeth whitening is the safest and most effective way to remove stains and yellowing caused by coffee, tea, and age. Our treatments use clinical-grade gels that protect your enamel while delivering dramatic results.",
    signs: ["Yellow or discolored teeth", "Surface stains from food or drink", "Preparing for a wedding or milestone", "Desire for a more youthful appearance"],
    steps: [
      { title: "Health Check", desc: "We ensure your teeth and gums are healthy before applying any whitening agents." },
      { title: "Barrier Application", desc: "We protect your sensitive gums using a special medical-grade barrier." },
      { title: "Gel Activation", desc: "The whitening gel is applied and activated to break up deep stains." },
      { title: "Polishing Finish", desc: "We finish with a desensitizing polish to keep your teeth comfortable and glowing." }
    ],
    faqs: [
      { q: "How white will my teeth get?", a: "Most patients see a lift of 4-8 shades in just one hour." },
      { q: "Does it cause sensitivity?", a: "Our advanced formula is designed for sensitive teeth, minimizing any 'zingers' after treatment." },
      { q: "How long do results last?", a: "Results can last 1-2 years depending on your diet and smoking habits." },
      { q: "Are home kits a good idea?", a: "Only if they are custom-fitted by a dentist. Over-the-counter kits can damage your gums." },
      { q: "Can I whiten my veneers?", a: "No, whitening only works on natural enamel. We can discuss options for your restorations." }
    ],
    benefits: ["Instant confidence boost", "Years off your appearance", "Safe, enamel-friendly formula", "Tailored brightness levels", "Fast, one-visit results"]
  },
  5: {
    title: "Smile Makeover",
    heroText: "Total Aesthetic Transformation in Mumbai",
    whatIs: "A smile makeover is a collaborative journey that combines multiple treatments—like veneers, bonding, and whitening—to create your perfect look. It accounts for your skin tone, facial features, and personal goals for a truly bespoke result.",
    signs: ["Chips, cracks, or worn teeth", "Multiple gaps or alignment issues", "Internal staining that won't whiten", "Hiding your smile in photos"],
    steps: [
      { title: "The Discovery Session", desc: "We talk about what you love and hate about your smile, using photos and digital mock-ups." },
      { title: "The Trial Smile", desc: "You can 'test drive' your new smile using temporary materials before we finalize any work." },
      { title: "The Transformation", desc: "Our artisan dental technicians create your custom veneers or restorations." },
      { title: "The Final reveal", desc: "We bond your new teeth into place for a beautiful, life-changing finish." }
    ],
    faqs: [
      { q: "Is it expensive?", a: "Because it's bespoke, we can plan it in phases to fit your budget and timeline." },
      { q: "Will I look like I have fake teeth?", a: "Never. Dr. Aarathi focuses on 'Natural Aesthetics' that match your real features." },
      { q: "How long does it take?", a: "Full makeovers usually take 2-3 visits over the course of a month." },
      { q: "Can I see what I'll look like first?", a: "Yes! Our digital smile design software shows your 'after' photo before we start." },
      { q: "Do makeovers hurt?", a: "We use minimally invasive techniques to preserve as much natural tooth as possible." }
    ],
    benefits: ["Complete facial rejuvenation", "Fixed multiple issues at once", "Natural-looking results", "Long-lasting craftsmanship", "Psychological boost in self-esteem"]
  },
  6: {
    title: "Kids Dentistry",
    heroText: "A Positive Start for Little Smiles",
    whatIs: "Pediatric dentistry focuses on the unique needs of children from their first tooth through their teens. Our goal is to makeทุก visit a fun, fearless adventure that builds a lifetime of positive oral health habits.",
    signs: ["Child's first tooth appearing", "Child reaching 1 year of age", "Difficulty brushing at home", "Complaints of mouth pain or sensitivity"],
    steps: [
      { title: "The Fun Intro", desc: "We let children explore the 'magic' chair and instruments at their own pace." },
      { title: "Gentle Polish", desc: "A 'tickle brush' cleaning that removes plaque while feeling fun." },
      { title: "Fissure Sealants", desc: "We place thin, protective coatings on molars to prevent 90% of childhood cavities." },
      { title: "Parent Education", desc: "We share easy tips to make brushing at home stress-free for both of you." }
    ],
    faqs: [
      { q: "When should I first bring my child?", a: "As soon as their first tooth appears, or by their first birthday." },
      { q: "What if my child is afraid?", a: "We specialize in anxiety. We never force treatment and always work with play." },
      { q: "How do sealants help?", a: "They act as a 'raincoat' for teeth, keeping sugar and germs out of deep grooves." },
      { q: "Do baby teeth really matter?", a: "Yes! They hold space for adult teeth and are vital for speech development." },
      { q: "Are X-rays safe for kids?", a: "Our digital X-rays use 90% less radiation and are only taken when strictly necessary." }
    ],
    benefits: ["Fear-free dental habits", "Early detection of alignment issues", "Highly effective cavity prevention", "Positive environment for kids", "Expert guidance for parents"]
  },
  7: {
    title: "Gum Treatment",
    heroText: "The Foundation of Oral Health",
    whatIs: "Periodontal (gum) treatment prevents and stops the progression of gum disease. If your gums are bleeding, receding, or sore, we use deep-cleaning technology to remove harmful bacteria and restore your mouth's health.",
    signs: ["Gums that bleed when brushing", "Persistent bad breath (halitosis)", "Receding gums or longer-looking teeth", "Loose or shifting teeth"],
    steps: [
      { title: "Full Assessment", desc: "We measure 'pockets' between teeth and gums to check for bone loss." },
      { title: "Deep Cleaning", desc: "We remove tartar and plaque from below the gum line where brushes can't reach." },
      { title: "Laser Sanitization", desc: "Advanced dental lasers can target and kill bacteria without damaging healthy tissue." },
      { title: "Maintenance Plan", desc: "A custom hygiene schedule to ensure the infection doesn't return." }
    ],
    faqs: [
      { q: "Is gum disease reversible?", a: "In early stages (gingivitis), yes. In later stages, we can manage and stop it." },
      { q: "Do deep cleanings hurt?", a: "We use localized numbing gel so you feel nothing but a gentle vibration." },
      { q: "Why do my gums bleed?", a: "Bleeding is a sign of infection. It's your body's way of asking for help." },
      { q: "Is gum disease linked to heart health?", a: "Yes, research shows a strong link between gum inflammation and heart issues." },
      { q: "Can I catch gum disease?", a: "The bacteria that cause it can be shared through saliva, so it's best the whole family is checked." }
    ],
    benefits: ["Prevents tooth loss", "Eliminates bad breath", "Protects systemic heart health", "Reduces gum sensitivity", "Stops unsightly gum recession"]
  },
  8: {
    title: "Emergency Care",
    heroText: "Urgent Dental Relief in Mumbai",
    whatIs: "Dental emergencies don't wait for convenient times. Whether it's a broken tooth, severe pain, or a lost crown, we provide same-day urgent care to stop the pain and stabilize your smile.",
    signs: ["Intense, throbbing toothache", "A tooth that has been knocked out", "Severe swelling of the face or gums", "Uncontrolled bleeding from the mouth"],
    steps: [
      { title: "Triage Call", desc: "Call us and we will give you immediate advice over the phone to stabilize the area." },
      { title: "Same-Day Appointment", desc: "We hold emergency slots open every day to see you as quickly as possible." },
      { title: "Pain Suppression", desc: "Our first priority is making you comfortable and pain-free." },
      { title: "Definitive Treatment", desc: "We repair the damage or treat the infection to ensure long-term safety." }
    ],
    faqs: [
      { q: "How soon can I be seen?", a: "We aim to see all dental emergencies on the same day they occur." },
      { q: "What if a tooth is knocked out?", a: "Place it in a cup of milk and get to us within 60 minutes—we may be able to save it!" },
      { q: "Do you offer out-of-hours care?", a: "We provide weekend appointments for extreme emergencies for our residents." },
      { q: "Is an emergency visit expensive?", a: "We are transparent about our emergency fees. Relief is our priority." },
      { q: "What should I do for a broken tooth?", a: "Rinse with warm salt water and keep any pieces for us to examine." }
    ],
    benefits: ["Instant pain relief", "Prevents permanent damage", "Stabilizes life-impacting injuries", "Expert advice under pressure", "Peace of mind for the whole family"]
  }
};

const SMILE_TRANSFORMATIONS = [
  // Orthodontics/Braces
  { id: 1, type: "Metal Braces", caption: "Perfect alignment achieved for a college student. Precise correction of crowding in 14 months.", url: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?q=80&w=2083&auto=format&fit=crop" },
  { id: 2, type: "Clear Aligners", caption: "Discreet transformation for a working professional. Straightened teeth seamlessly in 10 months.", url: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2074&auto=format&fit=crop" },
  { id: 3, type: "Ceramic Braces", caption: "Aesthetically pleasing braces that blended with her teeth. Beautiful smile arc restoration.", url: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=2070&auto=format&fit=crop" },
  // Implants/Restoration
  { id: 4, type: "Dental Implants", caption: "Restoring a missing molar for better chewing and a complete smile. Lifetime durability.", url: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=2074&auto=format&fit=crop" },
  { id: 5, type: "Smile Makeover", caption: "Complete aesthetic redesign using veneers for chipped and discolored front teeth.", url: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=2070&auto=format&fit=crop" },
  { id: 6, type: "Teeth Whitening", caption: "Dramatic brightening for a bride-to-be. 6 shades lift in just one session.", url: "https://images.unsplash.com/photo-1473232117216-c950d48277bb?q=80&w=2070&auto=format&fit=crop" },
  // Kids
  { id: 7, type: "Pediatric Care", caption: "Painless cavity filling for a 7-year-old. making dental visits a happy habit.", url: "https://images.unsplash.com/photo-1588776814546-1ffce47267a5?q=80&w=2070&auto=format&fit=crop" },
  { id: 8, type: "Gum Wellness", caption: "Healthy, pink gums restored after specialized scaling and root planing treatment.", url: "https://images.unsplash.com/photo-1445527815219-ecbfec67492e?q=80&w=2070&auto=format&fit=crop" },
  { id: 9, type: "Laser Dentistry", caption: "Painless gum contouring using advanced laser technology for a more balanced smile.", url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2670&auto=format&fit=crop" },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'services' | 'service-detail' | 'gallery' | 'booking' | 'contact' | 'blog' | 'best-dentist'>('home');
  const [activeServiceId, setActiveServiceId] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Take first 4 for the summary
  const summaryServices = SERVICES.slice(0, 4);

  const navigate = (page: 'home' | 'about' | 'services' | 'service-detail' | 'gallery' | 'booking' | 'contact' | 'blog' | 'best-dentist', serviceId: number | null = null) => {
    setCurrentPage(page);
    setActiveServiceId(serviceId);
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  };

  const [isBotOpen, setIsBotOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Hello! I'm Dr. Aarathi's AI assistant. How can I help you with your smile today?" }
  ]);
  const [userInput, setUserInput] = useState("");
  const [isBotLoading, setIsBotLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!userInput.trim() || isBotLoading) return;
    const userMsg = userInput;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setUserInput("");
    setIsBotLoading(true);

    try {
      const history = chatMessages.slice(1).map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model' as const,
        parts: [{ text: msg.text }]
      }));
      const botResponse = await getChatResponse(userMsg, history);
      setChatMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (e) {
      setChatMessages(prev => [...prev, { role: 'bot', text: `I'm having a little trouble. Please call ${CLINIC_INFO.phone}.` }]);
    } finally {
      setIsBotLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-sky-100 selection:text-sky-900 border-t-4 border-brand-primary">
      {/* Bot Button */}
      <button 
        onClick={() => setIsBotOpen(!isBotOpen)}
        className="fixed bottom-8 right-8 z-[100] h-16 w-16 rounded-full bg-brand-primary text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
      >
        <MessageSquare size={32} />
      </button>

      {/* Bot Modal */}
      {isBotOpen && (
        <div className="fixed bottom-28 right-8 z-[100] w-80 glass rounded-[2rem] border-white/40 shadow-2xl overflow-hidden flex flex-col max-h-[500px]">
          <div className="bg-brand-primary p-6 text-white flex items-center gap-4">
            <div className="h-12 w-12 rounded-full border-2 border-white/50 overflow-hidden shadow-xl shrink-0 bg-white">
               <img src="https://lh3.googleusercontent.com/d/1COkAp7GWnhWAeoCES-p0HsL5wUKiWa7e" alt="Dr. Aarathi" className="w-full h-full object-cover scale-[1.0] origin-center" referrerPolicy="no-referrer" />
            </div>
            <div>
              <h3 className="font-black text-lg">Smile Assistant</h3>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-80 italic">Powered by Winning Smile AI</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-6 max-h-80">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'bot' && (
                  <div className="h-8 w-8 rounded-full overflow-hidden border border-white/40 shrink-0 mb-1 shadow-sm bg-white">
                    <img src="https://lh3.googleusercontent.com/d/1COkAp7GWnhWAeoCES-p0HsL5wUKiWa7e" alt="AI Agent" className="w-full h-full object-cover scale-[1.0] origin-center" referrerPolicy="no-referrer" />
                  </div>
                )}
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm font-bold ${msg.role === 'user' ? 'bg-brand-primary text-white rounded-tr-none' : 'glass-dark text-slate-800 rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-white/20 flex gap-2">
            <input 
              type="text" 
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask anything..."
              className="flex-1 bg-white/50 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-brand-primary"
            />
            <button onClick={handleSendMessage} className="bg-brand-primary text-white p-2 rounded-xl"><ArrowRight size={18} /></button>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full glass border-b border-white/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('home')}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-white shadow-lg shadow-sky-200/50">
              <Smile size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-brand-dark leading-none">{CLINIC_INFO.name}</span>
              <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest mt-1">Gently cared for since 2011</span>
            </div>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <button onClick={() => navigate('home')} className={`text-sm font-bold transition-colors ${currentPage === 'home' ? 'text-brand-primary' : 'text-slate-500 hover:text-brand-primary'}`}>Home</button>
            <button onClick={() => navigate('about')} className={`text-sm font-bold transition-colors ${currentPage === 'about' ? 'text-brand-primary' : 'text-slate-500 hover:text-brand-primary'}`}>About Dr. Aarathi</button>
            <button onClick={() => navigate('services')} className={`text-sm font-bold transition-colors ${currentPage === 'services' ? 'text-brand-primary' : 'text-slate-500 hover:text-brand-primary'}`}>Treatments</button>
            <button onClick={() => navigate('gallery')} className={`text-sm font-bold transition-colors ${currentPage === 'gallery' ? 'text-brand-primary' : 'text-slate-500 hover:text-brand-primary'}`}>Gallery</button>
            <button onClick={() => navigate('contact')} className={`text-sm font-bold transition-colors ${currentPage === 'contact' ? 'text-brand-primary' : 'text-slate-500 hover:text-brand-primary'}`}>Contact</button>
            <button onClick={() => navigate('blog')} className={`text-sm font-bold transition-colors ${currentPage === 'blog' ? 'text-brand-primary' : 'text-slate-500 hover:text-brand-primary'}`}>Education</button>
            <button 
              onClick={() => navigate('booking')}
              className="rounded-full bg-brand-primary px-6 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-sky-300/30 transition hover:bg-brand-dark hover:scale-105 active:scale-95"
            >
              Book Appointment
            </button>
          </div>

          <button className="md:hidden text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass border-t border-white/20 px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              <button onClick={() => navigate('home')} className="text-left py-2 font-bold text-slate-600">Home</button>
              <button onClick={() => navigate('about')} className="text-left py-2 font-bold text-slate-600">About Dr. Aarathi</button>
              <button onClick={() => navigate('services')} className="text-left py-2 font-bold text-slate-600">Treatments</button>
              <button onClick={() => navigate('gallery')} className="text-left py-2 font-bold text-slate-600">Gallery</button>
              <button onClick={() => navigate('contact')} className="text-left py-2 font-bold text-slate-600">Contact</button>
              <button onClick={() => navigate('blog')} className="text-left py-2 font-bold text-slate-600">Patient Education</button>
              <button 
                onClick={() => navigate('booking')}
                className="w-full rounded-xl bg-brand-primary py-3 font-extrabold text-white mt-4"
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      <main className="pt-20">
        {currentPage === 'home' ? (
          <>
            {/* 1. Reassuring Hero Section */}
            <section className="relative px-6 pt-16 pb-24 md:pt-32 md:pb-40">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-4 py-1.5 text-xs font-bold tracking-wider text-brand-dark uppercase">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
                  </span>
                  Accepting New Patients in {CLINIC_INFO.area}
                </div>
                <h1 className="mb-6 text-5xl leading-[1.05] font-extrabold text-slate-900 md:text-7xl tracking-tighter">
                  Terrified of the dentist? <br />
                  <span className="text-brand-primary">You're in safe hands.</span>
                </h1>
                <p className="mb-8 text-lg leading-relaxed text-slate-600 md:text-xl max-w-xl">
                  We specialize in helping nervous patients rediscover their confidence through gentle, pain-free dentistry. Your comfort isn't just a promise—it's our entire philosophy.
                </p>
                
                <div className="flex flex-col gap-4 sm:flex-row items-start">
                  <div className="w-full sm:w-auto">
                    <button className="w-full flex items-center justify-center gap-2 rounded-full bg-brand-primary px-10 py-5 text-xl font-black text-white shadow-xl shadow-sky-400/20 transition hover:bg-brand-dark leading-none hover:shadow-sky-400/40">
                      Reserve My Seat <ChevronRight size={22} />
                    </button>
                    <p className="mt-2 text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest">{CLINIC_INFO.specialOffer}</p>
                  </div>
                  <button className="flex items-center justify-center gap-3 px-6 py-4 text-slate-600 font-bold hover:text-brand-primary transition-colors">
                     <div className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-slate-200 shadow-sm">
                        <Phone size={18} />
                     </div>
                     <span>Talk to Us First</span>
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl relative border-8 border-white/40">
                  <img 
                    src="https://lh3.googleusercontent.com/d/1COkAp7GWnhWAeoCES-p0HsL5wUKiWa7e" 
                    alt="Dr. Aarathi - Your gentle dentist in Mumbai" 
                    className="h-full w-full object-cover object-center scale-[1.05] transition-transform duration-700 hover:scale-[1.1]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8 glass rounded-2xl p-6 shadow-2xl border-white/50">
                    <div className="flex items-center gap-4">
                      <div className="h-14 w-14 rounded-full border-4 border-white shadow-lg overflow-hidden shrink-0 bg-white">
                          <img src="https://lh3.googleusercontent.com/d/1COkAp7GWnhWAeoCES-p0HsL5wUKiWa7e" alt="Dr. Aarathi" referrerPolicy="no-referrer" className="h-full w-full object-cover scale-[1.0] origin-center" />
                      </div>
                      <div>
                        <p className="text-base font-black text-slate-900">{CLINIC_INFO.dentist}</p>
                        <p className="text-xs font-bold text-slate-500 leading-tight">"{CLINIC_INFO.qualification}. Your smile, our passion."</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Reassuring Stats Bar */}
        <section className="mx-auto max-w-7xl px-6 mb-24">
          <div className="glass rounded-[2rem] py-12 px-8 shadow-inner border-white/30">
            <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1">
                <p className="text-4xl font-black text-brand-dark tracking-tighter">98%</p>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Reports No Pain</p>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black text-brand-dark tracking-tighter">15+</p>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Years of Listening</p>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black text-brand-dark tracking-tighter">500+</p>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Nervous Patients Helped</p>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black text-brand-dark tracking-tighter">Free</p>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Initial Consultation</p>
              </div>
            </div>
          </div>
        </section>

          <section id="about" className="px-6 py-24 relative overflow-hidden bg-white/40">
            <div className="mx-auto max-w-4xl text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-primary mb-6 block">Our Heart & Philosophy</span>
              <h2 className="mb-8 text-4xl font-extrabold text-slate-900 md:text-6xl tracking-tight leading-[1.1]">
                We see the <span className="text-brand-primary">person</span>, <br /> not just the patient.
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-10">
                At {CLINIC_INFO.name}, we understand that dental anxiety is real. That's why we've traded clinical coldness for warm blankets, calming scents, and a team that actually takes the time to listen to your concerns.
              </p>
              <div className="flex flex-wrap justify-center gap-12 mb-16">
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-16 w-16 glass rounded-full flex items-center justify-center text-brand-primary shadow-sm border-white/50">
                        <Clock size={32} />
                    </div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Never Rushed</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-16 w-16 glass rounded-full flex items-center justify-center text-brand-primary shadow-sm border-white/50">
                        <ShieldCheck size={32} />
                    </div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pain-Free Tech</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-16 w-16 glass rounded-full flex items-center justify-center text-brand-primary shadow-sm border-white/50">
                        <Heart size={32} />
                    </div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Empathetic Team</span>
                  </div>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => navigate('about')}
                  className="text-brand-dark font-black underline decoration-brand-primary decoration-4 underline-offset-8 text-lg hover:text-brand-primary transition-colors"
                >
                  Meet Dr. Aarathi
                </button>
                <button 
                  onClick={() => navigate('services')}
                  className="text-brand-dark font-black underline decoration-brand-primary decoration-4 underline-offset-8 text-lg hover:text-brand-primary transition-colors"
                >
                  View All Treatments
                </button>
              </div>
            </div>
          </section>

        {/* 4. Purposeful Services */}
        <section id="services" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-20 text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary mb-4 block">Personalized Care</span>
              <h2 className="text-4xl font-extrabold text-slate-900 md:text-5xl tracking-tight">Gentle solutions for your comfort.</h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {summaryServices.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => navigate('service-detail', service.id)}
                  className="group glass rounded-2xl p-10 transition-all hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-2xl shadow-sky-400/5 cursor-pointer"
                >
                  <div className="mb-8 h-12 w-12 flex items-center justify-center rounded-xl bg-sky-100 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all transform group-hover:rotate-6">
                    <service.icon size={24} />
                  </div>
                  <h3 className="mb-4 text-xl font-black text-slate-900 leading-tight">{service.name}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-semibold">{service.desc}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
               <button 
                onClick={() => navigate('services')}
                className="rounded-full border-2 border-slate-200 px-8 py-3 text-sm font-bold text-slate-600 hover:border-brand-primary hover:text-brand-primary transition-all"
               >
                  Browse all our gentle treatments
               </button>
            </div>
          </div>
        </section>

        {/* 5. Empathy "Why Choose Us" */}
        <section id="why-us" className="px-6 py-24 relative">
          <div className="mx-auto max-w-7xl">
             <div className="glass rounded-[3rem] p-8 md:p-20 border-white/50">
               <div className="grid gap-20 lg:grid-cols-2 items-center">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl group border-4 border-white">
                      <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2670&auto=format&fit=crop" alt="Dr. Aarathi's Clinic" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/20 to-transparent" />
                     <div className="absolute top-6 left-6 glass rounded-lg px-4 py-2 font-bold text-xs text-brand-dark uppercase tracking-widest scale-90">
                        Built for Comfort
                     </div>
                  </div>
                  <div>
                    <h2 className="mb-10 text-4xl font-extrabold text-slate-900 tracking-tighter leading-none">Treating the fear, <br /> celebrating the smile.</h2>
                    <ul className="space-y-8">
                       {[
                         { title: "Judgement-Free Zone", text: "Haven't seen a dentist in years? That's okay. We're just happy you're here now." },
                         { title: "Advanced Pain Control", text: "Computer-aided anesthesia means you might not even feel the local drip." },
                         { title: "Transparency First", text: "No surprise bills or hidden costs. We discuss every detail before we start." },
                         { title: "Calming Amenities", text: "Noise-cancelling headphones and weighted blankets available for every visit." },
                         { title: "Post-Care Support", text: "We follow up personally after your treatment to ensure you're doing great." }
                       ].map((item, i) => (
                         <li key={i} className="flex gap-5 group">
                            <div className="h-8 w-8 shrink-0 mt-1 flex items-center justify-center rounded-full bg-sky-100 text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                               <CheckCircle2 size={16} />
                            </div>
                            <div>
                               <h4 className="font-extrabold text-slate-900 leading-tight mb-2 text-lg">{item.title}</h4>
                               <p className="text-sm font-semibold text-slate-500 leading-relaxed">{item.text}</p>
                            </div>
                         </li>
                       ))}
                    </ul>
                  </div>
               </div>
             </div>
          </div>
        </section>

            <section className="px-6 py-24 pb-40">
              <div className="mx-auto max-w-7xl">
                <div className="mb-16 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary mb-4 block">Patient Success Stories</span>
                    <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Real people, real relief.</h2>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { name: "Anitha", text: "Dr. Aarathi is the best orthodontist in Andheri. My braces treatment was so smooth, and the result is better than I expected!", treatment: "Orthodontics" },
                    { name: "Rajesh Kumar", text: "Very gentle with root canal treatment. I was scared initially but didn't feel any pain at all. Highly recommended clinic in Mumbai.", treatment: "Gentle Root Canal" },
                    { name: "Karthik", text: "Opted for Invisalign here. The digital scanning process was very advanced. No messy impressions. Great experience so far.", treatment: "Clear Aligners" },
                    { name: "Meena", text: "My 5-year-old daughter loves coming here. The staff is very friendly and patient with kids. Best pediatric dental care in our area.", treatment: "Kids Dentistry" },
                    { name: "Suresh", text: "Got my dental implants done. The procedure was explained clearly, and the cost was very reasonable. Chewing feels natural now.", treatment: "Dental Implants" },
                    { name: "Divya S.", text: "The whitening treatment before my wedding gave me so much confidence. My smile looked radiant in all the photos!", treatment: "Teeth Whitening" },
                    { name: "Vijay", text: "Visited for a sudden toothache. They accommodated me immediately and fixed the issue. Truly a lifesaver in emergencies.", treatment: "Emergency Care" },
                    { name: "Lavanya", text: "The smile makeover has changed my life. I used to be conscious of my front teeth, but now I can't stop smiling. Thank you, Dr. Aarathi!", treatment: "Smile Design" },
                  ].map((testimonial, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="glass rounded-3xl p-8 hover:shadow-2xl transition-all border-white/50 relative group"
                    >
                      <div className="absolute -top-4 -right-4 h-10 w-10 glass rounded-full flex items-center justify-center shadow-lg border-white transition-transform group-hover:scale-110">
                        <Heart size={16} className="text-red-400 fill-red-400" />
                      </div>
                      <div className="mb-4 flex text-amber-500 scale-90 origin-left">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="currentColor" />)}
                      </div>
                      <p className="mb-8 font-bold text-slate-700 leading-relaxed italic text-base">"{testimonial.text}"</p>
                      <div className="flex items-center gap-4 pt-6 border-t border-slate-100/50">
                        <div className="h-10 w-10 rounded-full ring-2 ring-white shadow-md overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                          <img src={`https://picsum.photos/seed/patient${i}/100/100`} alt={testimonial.name} referrerPolicy="no-referrer" />
                        </div>
                        <div>
                          <h4 className="font-black text-sm text-slate-900 leading-none mb-1">{testimonial.name}</h4>
                          <p className="text-[9px] font-black uppercase tracking-widest text-brand-primary truncate">{testimonial.treatment}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : currentPage === 'about' ? (
          <section className="px-6 py-24 md:py-32 overflow-hidden">
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-16 lg:grid-cols-12 items-start">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="lg:col-span-5 sticky top-32"
                >
                  <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/60 bg-white">
                    <img 
                      src="https://lh3.googleusercontent.com/d/1COkAp7GWnhWAeoCES-p0HsL5wUKiWa7e" 
                      alt={CLINIC_INFO.dentist} 
                      className="w-full h-auto object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-2xl border-white/40">
                       <p className="text-sm font-black text-brand-primary uppercase tracking-widest mb-1">Chief Orthodontist</p>
                       <h3 className="text-2xl font-black text-slate-900">{CLINIC_INFO.dentist}</h3>
                       <p className="text-xs font-bold text-slate-500 italic mt-2">"Your journey to a winning smile starts with trust."</p>
                    </div>
                  </div>
                  
                  <div className="mt-8 flex justify-center gap-4">
                     {["BDS, MDS (Orthodontics)", "Gold Medalist", "12+ Years Exp"].map((cert, i) => (
                        <div key={i} className="glass px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-wider text-slate-500 border-white/60">
                          {cert}
                        </div>
                     ))}
                  </div>
                </motion.div>

                <div className="lg:col-span-7">
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary mb-6 block">The Person Behind The Smile</span>
                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none mb-10">
                      Meet <span className="text-brand-primary">Dr. Aarathi.</span>
                    </h1>
                    
                    <div className="space-y-12 text-slate-600">
                      <div>
                        <h3 className="text-2xl font-black text-slate-900 mb-4 flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-sky-100 flex items-center justify-center text-brand-primary"><Smile size={20} /></div>
                          Background & Expertise
                        </h3>
                        <p className="text-lg leading-relaxed font-medium">
                          Dr. Aarathi graduated with a Master's degree in Orthodontics (MDS) from one of India's premier dental institutions. Over the last {CLINIC_INFO.experience} years, she has dedicated her career to one single goal: creating winning smiles through precise, gentle, and ethical clinical practice in Mumbai.
                        </p>
                        <p className="mt-4 text-lg leading-relaxed font-medium">
                          She was awarded the Membership of the Faculty of Dental Surgery (MFDS) from the Royal College of Surgeons, England, and has completed extensive post-graduate residency in advanced restorative and oral surgery.
                        </p>
                      </div>

                      <div>
                         <h3 className="text-2xl font-black text-slate-900 mb-4 flex items-center gap-3">
                           <div className="h-8 w-8 rounded-lg bg-sky-100 flex items-center justify-center text-brand-primary"><Heart size={20} /></div>
                           A Gentler Philosophy
                         </h3>
                         <p className="text-lg leading-relaxed font-medium">
                           "I've seen too many people avoid the care they need because of a bad past experience. My philosophy is simple: **We listen before we look.** We never judge, we never rush, and we work at your pace."
                         </p>
                         <div className="mt-8 grid gap-4 sm:grid-cols-2">
                           {[
                             "Radical empathy in care",
                             "Non-judgmental assessment",
                             "Collaborative planning",
                             "Calming chairside manner"
                           ].map((point, i) => (
                             <div key={i} className="flex items-center gap-3 glass p-4 rounded-xl border-white/60 font-medium text-slate-700 text-sm">
                               <CheckCircle2 size={18} className="text-brand-primary" />
                               {point}
                             </div>
                           ))}
                         </div>
                      </div>

                      <div>
                        <h3 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-brand-primary flex items-center justify-center text-white"><ShieldCheck size={20} /></div>
                          Advanced Dental Technology
                        </h3>
                        <p className="text-lg leading-relaxed font-medium mb-8">
                          Dr. Aarathi has equipped {CLINIC_INFO.name} with the latest global technology to ensure precise results and comfort:
                        </p>
                        <ul className="grid gap-6">
                           {[
                             { title: "Intraoral 3D Scanners", desc: "Digital impressions for high-precision braces and crowns. No more gagging on putty." },
                             { title: "Digital Orthodontic Planning", desc: "Simulate your future smile before the treatment even begins." },
                             { title: "Low-Radiation Digital X-Rays", desc: "Safety first with advanced imaging for accurate diagnosis." },
                             { title: "Laser Dental Equipment", desc: "Minimally invasive treatments with faster healing times." }
                           ].map((tech, i) => (
                             <li key={i}>
                               <h4 className="font-black text-slate-900 text-base mb-1">{tech.title}</h4>
                               <p className="text-sm font-semibold text-slate-500">{tech.desc}</p>
                             </li>
                           ))}
                        </ul>
                      </div>

                      <div className="pt-8 border-t border-slate-200">
                        <h3 className="text-3xl font-black text-slate-900 mb-6">Let's start our conversation.</h3>
                        <p className="text-xl font-medium mb-10 leading-relaxed italic">
                          "If you've been putting off your dental health, I invite you to just come in for a chat. No pressure, no drills, just two people talking about how we can help you feel like yourself again."
                        </p>
                        <button 
                          onClick={() => navigate('home')}
                          className="rounded-full bg-brand-primary px-10 py-5 text-xl font-black text-white shadow-2xl shadow-sky-400/30 transition hover:bg-brand-dark hover:scale-105 active:scale-95"
                        >
                           Reserve My Free Chat
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
        ) : currentPage === 'service-detail' && activeServiceId && SERVICE_DETAILS[activeServiceId] ? (
          /* INDIVIDUAL SERVICE DETAIL PAGE */
          <section className="px-6 py-24 md:py-32">
             <div className="mx-auto max-w-5xl">
                {/* 1. Detail Hero */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mb-24"
                >
                  <button 
                    onClick={() => navigate('services')}
                    className="mb-8 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-brand-primary transition-colors"
                  >
                    <ChevronRight size={14} className="rotate-180" /> Back to All Treatments
                  </button>
                  <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8">
                    {SERVICE_DETAILS[activeServiceId].title} <br />
                    <span className="text-brand-primary">in {CLINIC_INFO.city}.</span>
                  </h1>
                  <p className="text-2xl text-slate-600 font-medium max-w-3xl mx-auto italic">
                    "{SERVICE_DETAILS[activeServiceId].heroText}"
                  </p>
                </motion.div>

                <div className="grid gap-20 lg:grid-cols-12 mb-32">
                  <div className="lg:col-span-7 space-y-12">
                     <div className="glass p-12 rounded-[3rem] border-white/60">
                        <h2 className="text-3xl font-black text-slate-900 mb-6">What is {SERVICE_DETAILS[activeServiceId].title}?</h2>
                        <p className="text-lg text-slate-600 leading-relaxed font-medium">
                          {SERVICE_DETAILS[activeServiceId].whatIs}
                        </p>
                     </div>

                     <div className="space-y-6">
                        <h2 className="text-3xl font-black text-slate-900 px-4">Signs you may need this:</h2>
                        <div className="grid gap-4 sm:grid-cols-2">
                           {SERVICE_DETAILS[activeServiceId].signs.map((sign, i) => (
                             <div key={i} className="glass p-6 rounded-2xl flex items-start gap-4 border-white/40">
                                <div className="mt-1 h-5 w-5 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                                   <CheckCircle2 size={14} />
                                </div>
                                <span className="font-bold text-slate-700">{sign}</span>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="lg:col-span-5 space-y-8">
                     <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl">
                        <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                           <Clock className="text-brand-primary" /> The Procedure
                        </h3>
                        <div className="space-y-8">
                           {SERVICE_DETAILS[activeServiceId].steps.map((step, i) => (
                             <div key={i} className="flex gap-6">
                                <span className="text-brand-primary font-black text-xl leading-none">{i + 1}</span>
                                <div>
                                   <h4 className="font-bold text-lg mb-1">{step.title}</h4>
                                   <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                                </div>
                             </div>
                           ))}
                        </div>
                     </div>

                     <div className="glass p-10 rounded-[3rem] border-white/60">
                        <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                           <Heart className="text-brand-primary" /> Why our patients love it
                        </h3>
                        <ul className="space-y-4">
                           {SERVICE_DETAILS[activeServiceId].benefits.map((benefit, i) => (
                             <li key={i} className="flex items-center gap-3 text-slate-600 font-bold">
                                <div className="h-1.5 w-1.5 rounded-full bg-brand-primary shrink-0" />
                                {benefit}
                             </li>
                           ))}
                        </ul>
                     </div>
                  </div>
                </div>

                {/* FAQ Section */}
                <div className="mb-32">
                   <div className="text-center mb-16">
                     <h2 className="text-4xl font-black text-slate-900 tracking-tight">Commonly Asked Questions</h2>
                     <p className="text-slate-500 font-bold mt-4 uppercase tracking-[0.2em] text-xs">Everything you need to know about {SERVICE_DETAILS[activeServiceId].title}</p>
                   </div>
                   <div className="grid gap-6 max-w-3xl mx-auto">
                      {SERVICE_DETAILS[activeServiceId].faqs.map((faq, i) => (
                        <div key={i} className="glass p-8 rounded-3xl border-white/60">
                           <h4 className="text-lg font-black text-slate-900 mb-3 flex items-start gap-3">
                              <span className="text-brand-primary shrink-0">Q:</span>
                              {faq.q}
                           </h4>
                           <p className="text-slate-600 font-medium leading-relaxed pl-8 border-l-2 border-brand-primary/20">
                              {faq.a}
                           </p>
                        </div>
                      ))}
                   </div>
                </div>

                {/* Final CTA */}
                <div className="glass p-16 rounded-[4rem] text-center border-white/60 shadow-2xl shadow-sky-400/10">
                   <h2 className="text-5xl font-black text-slate-900 mb-8 tracking-tighter">Ready to Rediscover <br /> <span className="text-brand-primary">Your Confidence?</span></h2>
                   <p className="text-xl text-slate-600 font-medium mb-12 max-w-2xl mx-auto">
                     Don't sit in silence and wait for the problem to grow. We're here to help you move forward at your own pace.
                   </p>
                   <div className="flex flex-col sm:flex-row justify-center gap-6">
                      <button 
                        onClick={() => navigate('booking')}
                        className="rounded-full bg-brand-primary px-12 py-6 text-2xl font-black text-white shadow-xl shadow-sky-400/30 transition hover:bg-brand-dark hover:scale-105 active:scale-95"
                      >
                        Book My Consultation
                      </button>
                      <button className="flex items-center justify-center gap-3 px-8 py-6 text-slate-600 font-bold hover:text-brand-primary transition-colors">
                        <Phone size={20} />
                        <span>Call to Talk: {CLINIC_INFO.phone}</span>
                      </button>
                   </div>
                   <p className="mt-8 text-xs font-black uppercase tracking-[0.3em] text-slate-400">
                     ✨ 100% Interest-Free Payment Plans Available
                   </p>
                </div>
             </div>
          </section>
        ) : currentPage === 'contact' ? (
          <section className="px-6 py-24 md:py-32">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-20">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary mb-6 block">Visit Our Boutique Clinic</span>
                <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8">
                  Find us in <br /> <span className="text-brand-primary italic">Mumbai.</span>
                </h1>
                <p className="mx-auto max-w-2xl text-xl text-slate-600 leading-relaxed font-medium">
                  We are conveniently located in the heart of Mumbai, making it easy for you to drop by for world-class dental care.
                </p>
              </div>

              <div className="grid gap-8 lg:grid-cols-3">
                {/* Location Card */}
                <div className="lg:col-span-2 glass rounded-[3rem] overflow-hidden border-white/60 relative group shadow-2xl">
                   <div className="aspect-[16/9] w-full bg-slate-200 relative">
                      <img src="https://picsum.photos/seed/london-map/1200/800" alt="Map Location" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-brand-primary/10 group-hover:bg-transparent transition-colors" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                         <div className="h-16 w-16 bg-brand-primary rounded-full flex items-center justify-center text-white shadow-2xl animate-bounce">
                           <MapPin size={32} />
                         </div>
                      </div>
                   </div>
                   <div className="p-12">
                      <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Prime Accessibility</h2>
                      <p className="text-slate-600 font-medium text-lg leading-relaxed mb-4">
                        Our clinic is designed to be as accessible as possible. Located at {CLINIC_INFO.address}, we are conveniently situated in {CLINIC_INFO.area}.
                      </p>
                      <div className="mb-8 p-6 bg-brand-primary/5 rounded-2xl border border-brand-primary/10">
                        <p className="text-xs font-black uppercase text-brand-primary mb-2 tracking-widest">Landmarks</p>
                        <p className="text-slate-600 font-bold text-sm leading-relaxed">
                          Opposite Pearl Heaven Chandiwala Complex and Good Luck Wine Shop; adjacent to Sterling Court G-Wing.
                        </p>
                      </div>
                      <button className="rounded-full bg-slate-900 px-8 py-4 text-sm font-black text-white uppercase tracking-widest hover:bg-black transition-all">
                        Get Open Maps Directions
                      </button>
                   </div>
                </div>

                {/* Info Column */}
                <div className="space-y-8">
                   {/* Contact Info */}
                   <div className="glass p-10 rounded-[3rem] border-white/60">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary mb-8">Direct Lines</h3>
                      <div className="space-y-6">
                         <div className="flex items-start gap-4">
                            <div className="h-10 w-10 glass rounded-full flex items-center justify-center text-brand-primary shrink-0">
                               <Phone size={18} />
                            </div>
                            <div>
                               <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Call Us</p>
                               <p className="text-lg font-black text-slate-900">{CLINIC_INFO.phone}</p>
                            </div>
                         </div>
                         <div className="flex items-start gap-4">
                            <div className="h-10 w-10 glass rounded-full flex items-center justify-center text-brand-primary shrink-0">
                               <MessageSquare size={18} />
                            </div>
                            <div>
                               <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">WhatsApp</p>
                               <p className="text-lg font-black text-slate-900">Instant Chat Available</p>
                            </div>
                         </div>
                      </div>
                   </div>

                   {/* Opening Hours */}
                   <div className="glass p-10 rounded-[3rem] border-white/60 bg-slate-900">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary mb-8">Clinic Hours</h3>
                      <div className="space-y-4 font-bold text-white">
                         <div className="flex justify-between items-center pb-2 border-b border-white/10 text-sm">
                            <span className="text-slate-400">Monday - Saturday</span>
                            <span className="text-right">10:00 AM - 1:30 PM <br/> 5:00 PM - 9:00 PM</span>
                         </div>
                         <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-400">Sunday</span>
                            <span className="text-brand-primary">10:00 AM - 1:00 PM</span>
                         </div>
                      </div>
                   </div>

                   {/* Emergency Note */}
                   <div className="glass p-10 rounded-[3rem] border-white/60 border-brand-primary/20">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Emergency Care</h3>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                        Tooth pain doesn't follow a schedule. If you're experiencing a dental emergency, call us immediately. We keep slots open specifically for urgent cases.
                      </p>
                      <button 
                        onClick={() => navigate('booking')}
                        className="text-brand-primary font-black text-xs uppercase tracking-widest flex items-center gap-2 group"
                      >
                         Emergency Services <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </button>
                   </div>
                </div>
              </div>

              <div className="mt-24 text-center">
                 <h2 className="text-4xl font-black text-slate-900 mb-6 italic">We can't wait to welcome you.</h2>
                 <p className="text-slate-500 font-bold max-w-xl mx-auto mb-10">
                   Whether it's your first check-up in a decade or a follow-up for your new implants, you'll always find a warm smile and a judgment-free welcome waiting for you at {CLINIC_INFO.name}.
                 </p>
                 <button 
                  onClick={() => navigate('booking')}
                  className="rounded-full bg-brand-primary px-12 py-5 text-xl font-black text-white shadow-2xl shadow-sky-400/30 transition hover:bg-brand-dark"
                 >
                    Schedule Your Visit
                 </button>
              </div>
            </div>
          </section>
        ) : currentPage === 'booking' ? (
          <section className="px-6 py-24 md:py-32">
            <div className="mx-auto max-w-5xl">
              <div className="text-center mb-20">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary mb-6 block">Take the First Step</span>
                <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8">
                  Let's make <br /> <span className="text-brand-primary italic">you smile again.</span>
                </h1>
                <p className="mx-auto max-w-2xl text-xl text-slate-600 leading-relaxed font-medium mb-12">
                  Booking is simple, fast, and completely judgment-free. Whether you prefer a quick message or a friendly chat over the phone, we're ready to help you move forward.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-20">
                   <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-500" /> New Patients Welcome</span>
                   <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-500" /> No Judgment Zone</span>
                   <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-500" /> Free Consultation</span>
                </div>
              </div>

              <div className="grid gap-12 lg:grid-cols-2">
                {/* Method 1: Contact Form */}
                <div className="glass p-10 md:p-14 rounded-[3rem] border-white/60 shadow-2xl">
                   <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">Rapid Booking</h2>
                   <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Full Name</label>
                        <input type="text" placeholder="Your Name" className="w-full rounded-2xl bg-white/50 border-2 border-slate-100 px-6 py-4 font-bold text-slate-900 focus:border-brand-primary focus:outline-none transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Phone Number</label>
                        <input type="tel" placeholder="Best number to reach you" className="w-full rounded-2xl bg-white/50 border-2 border-slate-100 px-6 py-4 font-bold text-slate-900 focus:border-brand-primary focus:outline-none transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Treatment of Interest</label>
                        <select className="w-full rounded-2xl bg-white/50 border-2 border-slate-100 px-6 py-4 font-bold text-slate-900 focus:border-brand-primary focus:outline-none transition-all appearance-none cursor-pointer">
                          <option>Not sure / Just a checkup</option>
                          {SERVICES.map(s => <option key={s.id}>{s.name}</option>)}
                        </select>
                      </div>
                      <button className="w-full rounded-2xl bg-brand-primary py-6 text-xl font-black text-white shadow-xl shadow-sky-400/30 transition hover:bg-brand-dark hover:scale-[1.02] active:scale-[0.98] mt-4">
                        Request Callback
                      </button>
                      <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">✨ We'll call you back within 2 business hours.</p>
                   </form>
                </div>

                {/* Method 2: Direct Contact */}
                <div className="space-y-8">
                   <div className="glass p-10 rounded-[3rem] border-white/60 hover:shadow-xl transition-all group overflow-hidden relative">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 blur-3xl -z-10 opacity-50 group-hover:opacity-100 transition-opacity" />
                      <div className="flex h-16 w-16 mb-8 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                        <MessageSquare size={32} />
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 mb-4">Chat on WhatsApp</h3>
                      <p className="text-slate-600 font-medium mb-8">
                        The fastest way to ask a simple question or find an available slot. Just send us a 'Hi'!
                      </p>
                      <button className="w-full rounded-2xl bg-green-600 py-5 text-lg font-black text-white shadow-lg shadow-green-200 transition hover:bg-green-700">
                         Start WhatsApp Chat
                      </button>
                   </div>

                   <div className="glass p-10 rounded-[3rem] border-white/60 hover:shadow-xl transition-all group relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100 blur-3xl -z-10 opacity-50 group-hover:opacity-100 transition-opacity" />
                      <div className="flex h-16 w-16 mb-8 items-center justify-center rounded-2xl bg-sky-50 text-brand-primary">
                        <Phone size={32} />
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 mb-4">Call Our Clinic</h3>
                      <p className="text-slate-600 font-medium mb-8">
                        Prefer to talk to a human? Our friendly team is ready to answer any concerns you have.
                      </p>
                      <button 
                        onClick={() => window.location.href = `tel:${CLINIC_INFO.phone}`}
                        className="w-full rounded-2xl bg-slate-900 py-5 text-lg font-black text-white shadow-lg shadow-slate-200 transition hover:bg-black"
                      >
                         Call {CLINIC_INFO.phone}
                      </button>
                   </div>
                </div>
              </div>

              <div className="mt-32 glass p-12 rounded-[3.5rem] border-white/60 flex flex-col md:flex-row items-center gap-12">
                 <div className="h-24 w-24 rounded-full border-4 border-white shadow-xl overflow-hidden shrink-0 bg-white">
                    <img src="https://lh3.googleusercontent.com/d/1COkAp7GWnhWAeoCES-p0HsL5wUKiWa7e" alt="Dr. Aarathi" referrerPolicy="no-referrer" className="h-full w-full object-cover scale-[1.0] origin-center" />
                 </div>
                 <div>
                    <h4 className="text-2xl font-black text-slate-900 mb-3 italic">"Creating winning smiles with gentle, precise care."</h4>
                    <p className="text-slate-500 font-bold leading-relaxed max-w-2xl">
                      I understand that dental visits can be daunting. At Winning Smile, we focus on a comfortable experience for every patient, from toddlers to grandparents. No judgment, just healthy smiles.
                    </p>
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400 mt-4">— Dr. Aarathi</p>
                 </div>
              </div>
            </div>
          </section>
        ) : currentPage === 'best-dentist' ? (
          <section className="px-6 py-24 md:py-32">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary mb-6 block">Mumbai's Trusted Smile Experts</span>
                <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8">
                  The Best Dentist in <br /> <span className="text-brand-primary italic">Andheri, Mumbai.</span>
                </h1>
                <p className="mx-auto max-w-2xl text-xl text-slate-600 leading-relaxed font-medium">
                  At {CLINIC_INFO.name}, we've redefined the dental experience. Combining orthodontic expertise with a patient-first approach right in the heart of Andheri East.
                </p>
              </div>

              {/* Authority Blocks */}
              <div className="grid gap-12 lg:grid-cols-3 mb-32">
                 <div className="glass p-12 rounded-[3.5rem] border-white/60">
                    <div className="h-12 w-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-8">
                       <Award size={24} />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Expert-Led Care</h3>
                    <p className="text-slate-600 font-medium leading-relaxed">
                       Led by {CLINIC_INFO.dentist}, our team brings over {CLINIC_INFO.experience} years of specialist expertise. We don't just fix teeth; we master the art of restorative and cosmetic dentistry.
                    </p>
                 </div>
                 <div className="glass p-12 rounded-[3.5rem] border-white/60">
                    <div className="h-12 w-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-8">
                       <ShieldCheck size={24} />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Cutting-Edge Tech</h3>
                    <p className="text-slate-600 font-medium leading-relaxed">
                       From 3D digital smile design to ultra-quiet microsurgical tools, we invest in the latest global technology to ensure your treatments are faster, safer, and completely painless.
                    </p>
                 </div>
                 <div className="glass p-12 rounded-[3.5rem] border-white/60">
                    <div className="h-12 w-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-8">
                       <Heart size={24} />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Patient-First Ethics</h3>
                    <p className="text-slate-600 font-medium leading-relaxed">
                       We specialize in helping nervous patients. Our clinic is a judgment-free zone where we move at your pace, ensuring you feel in total control of your health journey.
                    </p>
                 </div>
               {/* Detailed SEO Content Section */}
              <div className="grid gap-20 lg:grid-cols-2 items-center mb-32">
                 <div>
                    <h2 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">Why Mumbai Residents Choose {CLINIC_INFO.name}</h2>
                    <div className="space-y-8">
                       <div className="flex gap-6">
                          <CheckCircle2 className="text-brand-primary shrink-0" size={24} />
                          <div>
                             <h4 className="font-black text-slate-900 mb-2">Bespoke Treatment Plans</h4>
                             <p className="text-slate-500 text-sm">Every smile is unique. We create custom architectural plans for your teeth, balancing health, function, and aesthetics.</p>
                          </div>
                       </div>
                       <div className="flex gap-6">
                          <CheckCircle2 className="text-brand-primary shrink-0" size={24} />
                          <div>
                             <h4 className="font-black text-slate-900 mb-2">Andheri's Premier Cosmetic Hub</h4>
                             <p className="text-slate-500 text-sm">We are the go-to destination for high-end veneers, clear aligners, and dental implants in Mumbai.</p>
                          </div>
                       </div>
                       <div className="flex gap-6">
                          <CheckCircle2 className="text-brand-primary shrink-0" size={24} />
                          <div>
                             <h4 className="font-black text-slate-900 mb-2">Same-Day Emergency Relief</h4>
                             <p className="text-slate-500 text-sm">Dental pain can't wait. We keep dedicated slots open daily for Mumbai residents who need urgent clinical attention.</p>
                          </div>
                       </div>
                    </div>
                 </div>
                 <div className="glass rounded-[4rem] border-white/60 overflow-hidden shadow-2xl relative">
                    <img src="https://lh3.googleusercontent.com/d/1COkAp7GWnhWAeoCES-p0HsL5wUKiWa7e" alt="Dr. Aarathi - Best Dentist in Andheri" className="w-full h-auto object-cover object-center" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 to-transparent" />
                    <div className="absolute bottom-10 left-10 right-10 flex flex-col items-center">
                       <div className="h-0.5 w-12 bg-white/40 mb-4" />
                       <p className="text-white text-xl font-black italic text-center leading-tight">"A perfect smile is the best thing you can wear."</p>
                    </div>
                 </div>
              </div>

              </div>

              {/* Service Grid for SEO Landing */}
              <div className="mb-32">
                 <h2 className="text-center text-3xl font-black text-slate-900 mb-16 tracking-tight italic">Our Mumbai Specialist Services</h2>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {SERVICES.map(s => (
                       <div key={s.id} className="glass p-8 rounded-[2.5rem] border-white/60 text-center hover:bg-brand-primary/5 transition-colors group cursor-pointer" onClick={() => navigate('service-detail', s.id)}>
                          <div className="mb-4 flex justify-center text-brand-primary group-hover:scale-110 transition-transform">
                             <s.icon size={32} />
                          </div>
                          <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest">{s.name}</h4>
                       </div>
                    ))}
                 </div>
              </div>

              {/* Local Reassurance Footer */}
              <div className="glass p-16 rounded-[4rem] border-white text-center shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-96 h-96 bg-brand-primary/5 blur-3xl -z-10" />
                 <h2 className="text-4xl font-black text-slate-900 mb-6 italic tracking-tight">Your Search for the Best Finishes Here.</h2>
                 <p className="text-slate-500 font-bold mb-10 max-w-2xl mx-auto leading-relaxed">
                    We aren't just another dental practice. We are your partners in health, right here in Andheri. Join the thousands of local families who have trusted us with their smiles for {CLINIC_INFO.experience} years.
                 </p>
                 <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button 
                       onClick={() => navigate('booking')}
                       className="rounded-full bg-brand-primary px-12 py-5 text-xl font-black text-white shadow-xl shadow-sky-400/30 transition hover:bg-brand-dark"
                    >
                       Book My Mumbai Consult
                    </button>
                    <button 
                       onClick={() => navigate('contact')}
                       className="px-8 py-5 text-slate-600 font-bold hover:text-brand-primary transition-colors"
                    >
                       See Location & Hours
                    </button>
                 </div>
              </div>
            </div>
          </section>
        ) : currentPage === 'blog' ? (
          <section className="px-6 py-24 md:py-32">
            <div className="mx-auto max-w-4xl">
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="mb-12"
               >
                  <button onClick={() => navigate('home')} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-primary mb-8 hover:gap-4 transition-all">
                    <ArrowRight className="rotate-180" size={14} /> Back to Home
                  </button>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 block">Care for Your Smile — Patient Education</span>
                  <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-[1.1] mb-8">
                    Is Root Canal Treatment <span className="text-brand-primary italic">Painful?</span> The Truth Behind the Myth.
                  </h1>
                  <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                     <span>Published 19 April 2026</span>
                     <span className="h-1 w-1 rounded-full bg-slate-300" />
                     <span>By Dr. Aarathi</span>
                     <span className="h-1 w-1 rounded-full bg-slate-300" />
                     <span>8 Min Read</span>
                  </div>
               </motion.div>

               <div className="aspect-video w-full rounded-[3rem] overflow-hidden mb-16 shadow-2xl relative">
                  <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2670&auto=format&fit=crop" alt="Dr. Aarathi's Winning Smile Clinic" className="w-full h-full object-cover object-center" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
               </div>

               <div className="prose prose-slate max-w-none text-slate-600 font-medium">
                  <p className="text-xl text-slate-900 font-bold leading-relaxed mb-8">
                    If there is one phrase in the English language that tends to make people's palms sweat more than "public speaking" or "tax audit," it’s undoubtedly: "You need a root canal."
                  </p>
                  
                  <p className="mb-6 leading-relaxed">
                    The root canal has long been the designated 'villain' of dentistry. It is often used as a punchline in movies or a yardstick for pain in casual conversation. But as we see here at Dr. Aarathi's Winning Smile in Mumbai every day, the reputation of the root canal is outdated, exaggerated, and—honestly—quite unfair.
                  </p>

                  <h2 className="text-2xl font-black text-slate-900 mt-12 mb-6 tracking-tight">The Myth vs. The Reality</h2>
                  <p className="mb-6 leading-relaxed">
                    The biggest misconception is that the root canal procedure *causes* pain. In reality, the procedure is designed to *eliminate* pain. Most patients who come to see us needing a root canal are already in significant distress. They have a deep infection or inflammation in the "pulp" (the soft center of the tooth containing nerves).
                  </p>
                  <p className="mb-6 leading-relaxed">
                    When we perform the treatment, we are simply removing the source of that agony. Thanks to modern dental science, the actual experience of getting a root canal today is virtually indistinguishable from getting a routine filling.
                  </p>

                  <div className="glass p-10 rounded-[2.5rem] border-brand-primary/20 my-12">
                     <h3 className="text-lg font-black text-brand-primary uppercase tracking-widest mb-4">Did You Know?</h3>
                     <p className="italic font-bold text-slate-800">
                        Modern local anesthesia is so effective that most of our patients report feeling absolutely no sensation during the treatment. In fact, many are so relaxed that they fall asleep in the chair!
                     </p>
                  </div>

                  <h2 className="text-2xl font-black text-slate-900 mt-12 mb-6 tracking-tight">How Modern Technology Has Changed Everything</h2>
                  <p className="mb-6 leading-relaxed">
                    A few decades ago, dental technology was vastly different. Anesthetics were less powerful, and the instruments were less precise. Today, we utilize digital mapping and ultra-quiet microsurgical tools that allow for extreme precision. 
                  </p>
                  <p className="mb-6 leading-relaxed">
                    At our Mumbai clinic, we prioritize your comfort above all else. We use "gentle numbing" techniques that essentially eliminate the initial pinch often associated with injections. Once you are numb, the tooth is isolated, and the internal cleaning is done quickly and efficiently.
                  </p>

                  <h2 className="text-2xl font-black text-slate-900 mt-12 mb-6 tracking-tight">The Three Stages of Your Recovery</h2>
                  <p className="mb-8 leading-relaxed">
                    Understanding the timeline of a root canal helps remove the fear of the unknown. Here is what you can actually expect:
                  </p>
                  
                  <div className="space-y-8 mb-12">
                     <div className="flex gap-6">
                        <div className="h-10 w-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-black shrink-0">1</div>
                        <div>
                           <h4 className="font-black text-slate-900 mb-2 uppercase text-xs tracking-widest">Immediate Post-Op (0-24 Hours)</h4>
                           <p className="text-sm">Expect some lingering numbness. Once it wears off, the "throbbing" infection pain should be gone, replaced by a mild soreness in the jaw, similar to how a muscle feels after a workout.</p>
                        </div>
                     </div>
                     <div className="flex gap-6">
                        <div className="h-10 w-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-black shrink-0">2</div>
                        <div>
                           <h4 className="font-black text-slate-900 mb-2 uppercase text-xs tracking-widest">The Healing Window (1-3 Days)</h4>
                           <p className="text-sm">Any sensitivity can usually be managed perfectly with standard over-the-counter pain relief. You'll be back to eating soft foods and feeling significantly more comfortable.</p>
                        </div>
                     </div>
                     <div className="flex gap-6">
                        <div className="h-10 w-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-black shrink-0">3</div>
                        <div>
                           <h4 className="font-black text-slate-900 mb-2 uppercase text-xs tracking-widest">Full Integration (7+ Days)</h4>
                           <p className="text-sm">Once your custom crown is fitted, your tooth is essentially "reborn." It will function perfectly for eating, brushing, and smiling—and it won't hurt anymore.</p>
                        </div>
                     </div>
                  </div>

                  <h2 className="text-2xl font-black text-slate-900 mt-12 mb-6 tracking-tight">The Risky Alternative: Doing Nothing</h2>
                  <p className="mb-6 leading-relaxed">
                    The only thing more dangerous than fearing a root canal is ignoring the signs that you need one. An untreated tooth infection doesn't go away; it travels. It can seep into the jawbone, cause facial swelling, or lead to an abscess that requires an emergency extraction. 
                  </p>
                  <p className="mb-6 leading-relaxed">
                    Our goal is always to save your natural tooth. A root canal is the ultimate tool for doing exactly that. It's faster, cheaper, and far more comfortable than losing a tooth and needing a replacement later.
                  </p>

                  <h2 className="text-2xl font-black text-slate-900 mt-12 mb-6 tracking-tight">Final Thoughts: You're in Safe Hands</h2>
                  <p className="mb-12 leading-relaxed">
                    At Dr. Aarathi's Winning Smile, we specialize in helping nervous patients. We understand that your fear is real, even if the myth of "painful" root canals isn't. We will listen to you, go at your pace, and ensure that your experience is as relaxing as it is effective.
                  </p>

                  <div className="glass p-12 rounded-[3.5rem] border-white text-center shadow-2xl relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 blur-3xl -z-10" />
                     <h3 className="text-3xl font-black text-slate-900 mb-6 italic tracking-tight">Ready to live pain-free?</h3>
                     <p className="text-slate-500 font-bold mb-10 max-w-xl mx-auto">
                        Don't let dental anxiety keep you from a healthy smile. Schedule a gentle consultation today and let's get you feeling better.
                     </p>
                     <button 
                       onClick={() => navigate('booking')}
                       className="rounded-full bg-brand-primary px-12 py-5 text-xl font-black text-white shadow-xl shadow-sky-400/30 transition hover:bg-brand-dark"
                     >
                        Book Your Gentle Visit
                     </button>
                  </div>
               </div>
            </div>
          </section>
        ) : currentPage === 'gallery' ? (
          <section className="px-6 py-24 md:py-32">
            <div className="mx-auto max-w-7xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-20"
              >
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary mb-6 block">Visual Success</span>
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none mb-8">
                  Smile <span className="text-brand-primary italic">Transformations.</span>
                </h1>
                <p className="mx-auto max-w-2xl text-xl text-slate-600 leading-relaxed font-medium">
                  Results speak louder than clinical talk. Explore how we've helped our patients rediscover their confidence through personalized, pain-free dentistry.
                </p>
              </motion.div>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {SMILE_TRANSFORMATIONS.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="glass rounded-3xl overflow-hidden group border-white/40 shadow-xl transition-all hover:scale-[1.02]"
                  >
                    <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                      <div className="absolute top-4 left-4 z-10 glass px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-brand-primary border-white">
                        {item.type}
                      </div>
                      <img 
                        src={item.url} 
                        alt={item.type} 
                        className="w-full h-full object-cover grayscale-[0.2] transition-all group-hover:grayscale-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="p-8">
                       <p className="text-lg font-bold text-slate-800 leading-relaxed">
                         {item.caption}
                       </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-24 text-center">
                 <p className="text-slate-400 font-bold mb-8 italic">"Every smile transformation is bespoke. We don't do one-size-fits-all."</p>
                 <button 
                  onClick={() => navigate('home')}
                  className="rounded-full bg-brand-primary px-12 py-5 text-xl font-black text-white shadow-2xl shadow-sky-400/30 transition hover:bg-brand-dark"
                 >
                    Book Your Transformation
                 </button>
              </div>
            </div>
          </section>
        ) : (
          /* SERVICES PAGE CONTENT */
          <section className="px-6 py-24 md:py-32">
            <div className="mx-auto max-w-4xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-20"
              >
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary mb-6 block">Our Full Menu of Care</span>
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none mb-8">
                  Specialized Dental <br /> <span className="text-brand-primary">Services in {CLINIC_INFO.city}.</span>
                </h1>
                <p className="text-xl text-slate-600 leading-relaxed font-medium">
                  Whether you're looking to restore a missing tooth, straighten your smile, or find a gentle dentist for your children, our {CLINIC_INFO.area} clinic offers an exhaustive range of treatments tailored to your unique needs. We combine clinical precision with an uncompromising focus on your emotional comfort.
                </p>
              </motion.div>

              <div className="space-y-32">
                {/* Dental Implants */}
                <div id="implants" className="grid gap-12 md:grid-cols-2 items-center cursor-pointer group" onClick={() => navigate('service-detail', 1)}>
                  <div className="order-2 md:order-1">
                    <h2 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-brand-primary transition-colors">Painless Dental Implants</h2>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                      Losing a tooth can be a significant blow to your confidence and your ability to enjoy the foods you love. Our dental implants in {CLINIC_INFO.city} provide a permanent, life-like solution that feels and functions exactly like a natural tooth. Using advanced 3D planning, we ensure the placement is millimeter-perfect, minimizing recovery time and maximizing comfort.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                      The benefit to you? A restored smile that lasts a lifetime, improved jaw health, and the freedom to eat, speak, and laugh without ever worrying about a loose bridge or denture.
                    </p>
                  </div>
                  <div className="order-1 md:order-2 glass p-4 rounded-3xl border-white/60">
                    <img src="https://picsum.photos/seed/implant/800/600" alt="Dental Implants" className="rounded-2xl w-full shadow-lg" referrerPolicy="no-referrer" />
                  </div>
                </div>

                {/* Root Canal */}
                <div id="root-canal" className="grid gap-12 md:grid-cols-2 items-center cursor-pointer group" onClick={() => navigate('service-detail', 2)}>
                  <div className="glass p-4 rounded-3xl border-white/60">
                    <img src="https://picsum.photos/seed/endodontics/800/600" alt="Gentle Root Canal" className="rounded-2xl w-full shadow-lg" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-brand-primary transition-colors">Gentle Root Canal Treatment</h2>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                      Forget the scary stories you've heard. At {CLINIC_INFO.name}, we specialize in making root canal treatment a restorative, pain-free experience. If you're suffering from deep-seated pain or sensitivity, our ultra-fine endodontic techniques aim to save your natural tooth while completely numbing the area.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                      By choosing root canal therapy at Winning Smile, you can find instant relief from persistent toothaches and prevent the need for an extraction, keeping your natural bite and facial structure perfectly intact for years to come.
                    </p>
                  </div>
                </div>

                {/* Braces/Invisalign */}
                <div id="braces" className="grid gap-12 md:grid-cols-2 items-center cursor-pointer group" onClick={() => navigate('service-detail', 3)}>
                  <div className="order-2 md:order-1">
                    <h2 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-brand-primary transition-colors">Modern Braces & Invisalign</h2>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                      Whether you're an adult looking for a discreet solution like Invisalign or a parent seeking traditional orthodontics for your child, we offer bespoke alignment plans in {CLINIC_INFO.area}. Clear aligners are virtually invisible, allowing you to straighten your teeth without the "metal-mouth" look, while still being able to enjoy all your favorite foods.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                      A straighter smile isn't just about aesthetics; it makes your teeth easier to clean, reduces the risk of gum disease, and gives you a powerful boost in self-esteem that will have you smiling more in every photo.
                    </p>
                  </div>
                  <div className="order-1 md:order-2 glass p-4 rounded-3xl border-white/60">
                    <img src="https://picsum.photos/seed/braces/800/600" alt="Straightening" className="rounded-2xl w-full shadow-lg" referrerPolicy="no-referrer" />
                  </div>
                </div>

                {/* Whitening */}
                <div id="whitening" className="grid gap-12 md:grid-cols-2 items-center cursor-pointer group" onClick={() => navigate('service-detail', 4)}>
                  <div className="glass p-4 rounded-3xl border-white/60">
                    <img src="https://picsum.photos/seed/whitening/800/600" alt="Teeth Whitening" className="rounded-2xl w-full shadow-lg" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-brand-primary transition-colors">Professional Teeth Whitening</h2>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                      Want to brighten your smile for a wedding, a job interview, or just to feel better about your appearance? Our professional whitening treatments in Mumbai use safe, enamel-protecting agents that deliver results far superior to anything you'll find over the counter. We offer both in-office power whitening for instant results and custom-fit home trays for gradual brightening.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                      Our patients love the instant confidence boost that comes with a brighter smile. It’s one of the fastest, most non-invasive ways to transform your look and look years younger in just one visit.
                    </p>
                  </div>
                </div>

                {/* Smile Makeover */}
                <div id="makeover" className="grid gap-12 md:grid-cols-2 items-center cursor-pointer group" onClick={() => navigate('service-detail', 5)}>
                   <div className="order-2 md:order-1">
                    <h2 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-brand-primary transition-colors">Full Smile Makeovers</h2>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                      A Smile Makeover is a collaborative journey where we combine multiple cosmetic treatments—such as veneers, bonding, whitening, and aligners—to create your dream look. Dr. Aarathi uses digital mock-ups so you can "try on" your new smile before we even begin, ensuring you're 100% happy with the proposed outcome.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                      This is the ultimate confidence-building treatment. We focus on creating a smile that looks completely natural and harmonizes with your facial features, giving you the vibrant, healthy appearance you've always wanted.
                    </p>
                  </div>
                  <div className="order-1 md:order-2 glass p-4 rounded-3xl border-white/60">
                    <img src="https://picsum.photos/seed/makeover/800/600" alt="Smile Makeover" className="rounded-2xl w-full shadow-lg" referrerPolicy="no-referrer" />
                  </div>
                </div>

                {/* Kids Dentistry */}
                <div id="kids" className="grid gap-12 md:grid-cols-2 items-center cursor-pointer group" onClick={() => navigate('service-detail', 6)}>
                   <div className="glass p-4 rounded-3xl border-white/60">
                    <img src="https://picsum.photos/seed/kids-dentist/800/600" alt="Kids Dentistry" className="rounded-2xl w-full shadow-lg" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-brand-primary transition-colors">Magic Kids Dentistry</h2>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                      A child's first few visits to the dentist can set their attitude toward oral health for life. That's why we’ve designed our {CLINIC_INFO.area} clinic to be a fun, no-scare zone. We use "magic" words, interactive models, and a gentle touch to ensure your little ones feel like they're on an adventure, not in a doctor's office.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                      The benefit is clear: children who feel safe at the dentist are more likely to grow into adults with excellent oral health habits, preventing the need for complex dental work in the future.
                    </p>
                  </div>
                </div>

                {/* Gum Treatment */}
                <div id="gum" className="grid gap-12 md:grid-cols-2 items-center cursor-pointer group" onClick={() => navigate('service-detail', 7)}>
                  <div className="order-2 md:order-1">
                    <h2 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-brand-primary transition-colors">Advanced Gum Health</h2>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                      Healthy gums are the foundation of a healthy smile. If you've noticed bleeding while brushing or receding gums, our advanced periodontology treatments can help. We focus on non-invasive deep cleaning and maintenance to stop gum disease in its tracks, protecting your teeth from loosening or falling out.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                      By prioritizing your gum health, you're not just saving your teeth; you're protecting your overall systemic health, as healthy gums are linked to better heart health and reduced inflammation throughout the body.
                    </p>
                  </div>
                  <div className="order-1 md:order-2 glass p-4 rounded-3xl border-white/60">
                    <img src="https://picsum.photos/seed/gums/800/600" alt="Gum Care" className="rounded-2xl w-full shadow-lg" referrerPolicy="no-referrer" />
                  </div>
                </div>

                {/* Emergency Care */}
                <div id="emergency" className="grid gap-12 md:grid-cols-2 items-center cursor-pointer group" onClick={() => navigate('service-detail', 8)}>
                  <div className="glass p-4 rounded-3xl border-white/60">
                    <img src="https://picsum.photos/seed/emergency/800/600" alt="Emergency Care" className="rounded-2xl w-full shadow-lg" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-brand-primary transition-colors">Same-Day Emergency Relief</h2>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
                      Dental pain can be unbearable and often strikes at the worst times. Whether it's a throbbing toothache, a broken tooth, or a lost crown, our emergency dental team in {CLINIC_INFO.city} is ready to help. We reserve dedicated slots every day for urgent cases, ensuring you get the relief you need when you need it most.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                      Our first priority is stopping the pain and stabilizing your smile. You'll receive clear, calm advice and professional care to ensure no long-term damage occurs, giving you and your family total peace of mind.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-32 text-center glass p-16 rounded-[4rem] border-white/60">
                 <h2 className="text-4xl font-black text-slate-900 mb-8 leading-none italic">"Not sure which treatment is right for you?"</h2>
                 <p className="text-xl font-medium text-slate-600 mb-12">
                   Medical jargon can be confusing. That's why we offer a **100% Free Consultation** to talk through your goals in plain English. We'll build a plan together—no pressure, just help.
                 </p>
                 <button 
                  onClick={() => navigate('home')}
                  className="rounded-full bg-brand-primary px-12 py-6 text-2xl font-black text-white shadow-2xl shadow-sky-400/30 transition hover:bg-brand-dark hover:scale-105 active:scale-95"
                 >
                    Get My Free Plan
                 </button>
              </div>
            </div>
          </section>
        )}

        {/* 7. Conversion-Heavy Final CTA */}
        <section className="px-6 pb-24 relative">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-5xl glass rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden border-4 border-white shadow-[0_40px_100px_-20px_rgba(14,165,233,0.15)]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-200/20 blur-3xl -z-10" />
            <h2 className="mb-8 text-4xl font-extrabold text-slate-900 md:text-7xl tracking-tighter leading-none">
              Your comfort <br /> is our <span className="text-brand-primary decoration-brand-primary decoration-wavy decoration-2 underline underline-offset-8">mission.</span>
            </h2>
            <p className="mx-auto mb-14 max-w-2xl text-xl font-semibold text-slate-500 leading-relaxed">
               Don't let fear hold you back from the health you deserve. Join the {CLINIC_INFO.area} families who have rediscovered their smiles with us.
            </p>
            <div className="flex flex-col items-center justify-center gap-8">
              <button 
                onClick={() => navigate('booking')}
                className="w-full sm:w-auto rounded-full bg-brand-primary px-16 py-6 text-2xl font-black text-white shadow-2xl shadow-sky-400/30 transition hover:bg-brand-dark hover:scale-105 active:scale-95 leading-none"
              >
                Get My Free Custom Plan
              </button>
              <div className="flex flex-wrap items-center justify-center gap-8 text-slate-400 font-black text-[10px] uppercase tracking-[0.3em]">
                 <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-500" /> No Judgment</span>
                 <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-500" /> New Patients Welcome</span>
                 <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-500" /> Gentle Guarantee</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Reassuring Footer */}
        <footer id="contact" className="px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-4 mb-20">
               <div className="col-span-1 lg:col-span-2">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-white shadow-lg">
                      <Smile size={24} />
                    </div>
                    <span className="font-black text-2xl tracking-tighter text-brand-dark uppercase">{CLINIC_INFO.name}</span>
                  </div>
                  <p className="text-slate-500 font-bold text-lg max-w-sm mb-10 leading-relaxed">
                    A boutique dental experience designed to remove anxiety and restore confidence for the amazing residents of {CLINIC_INFO.area}.
                  </p>
                  <div className="flex gap-4">
                     {[MapPin, Phone, MessageSquare].map((I, i) => (
                       <div key={i} className="h-10 w-10 glass rounded-full flex items-center justify-center text-slate-400 hover:text-brand-primary transition-all cursor-pointer border-white/40">
                          <I size={18} />
                       </div>
                     ))}
                  </div>
               </div>
               
               <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8">Navigation</h4>
                  <ul className="space-y-4 font-bold text-slate-600">
                    <button onClick={() => navigate('home')} className="block hover:text-brand-primary transition-colors text-left w-full">Main Page</button>
                    <button onClick={() => navigate('about')} className="block hover:text-brand-primary transition-colors text-left w-full">Dr. Aarathi</button>
                    <button onClick={() => navigate('services')} className="block hover:text-brand-primary transition-colors text-left w-full">Detailed Treatments</button>
                    <button onClick={() => navigate('gallery')} className="block hover:text-brand-primary transition-colors text-left w-full">Smile Gallery</button>
                    <button onClick={() => navigate('best-dentist')} className="block hover:text-brand-primary transition-colors text-left w-full">Best Dentist in Andheri</button>
                    <button onClick={() => navigate('contact')} className="block hover:text-brand-primary transition-colors text-left w-full">Find Us</button>
                    <button onClick={() => navigate('blog')} className="block hover:text-brand-primary transition-colors text-left w-full">Education</button>
                    <li><a href="#" className="hover:text-brand-primary transition-colors block">Special Offer</a></li>
                  </ul>
               </div>

               <div className="glass rounded-2xl p-8 border-white/50">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary mb-6">Patient Hours</h4>
                  <p className="font-black text-slate-900 mb-2">{CLINIC_INFO.hours}</p>
                  <p className="text-xs font-bold text-slate-400 leading-relaxed">Emergency weekend appointments available upon request.</p>
               </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center glass rounded-3xl p-8 gap-8 border-white/40 shadow-xl shadow-sky-500/5">
              <div className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">
                📍 {CLINIC_INFO.address}
              </div>
              <div className="flex flex-col md:flex-row items-center gap-8 text-sm">
                <div className="flex items-center gap-3">
                   <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                   <span className="font-black text-brand-dark uppercase tracking-widest">{CLINIC_INFO.phone}</span>
                </div>
                <button 
                  onClick={() => navigate('booking')}
                  className="bg-slate-900 text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-black transition-all"
                >
                   Instant Booking
                </button>
              </div>
            </div>
            <div className="mt-12 text-center">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em]">© 2026 {CLINIC_INFO.name} • Professional Dental Care • Regulated by Health Commission</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
