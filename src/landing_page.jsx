import React, { useState } from 'react'
// import MarqueeContent from './'
import book from './assets/hero_img.webp'
import bestseller from './assets/bestseller.png'
import workedwith from './assets/workedwith.png'
import yourNewImage from './assets/testimonials (1).webp'
// import bookimage from './assets/coverpage.png'
import img3 from './assets/heroimg3.webp'
import award1 from './assets/Icon Of UAE 1.webp'
import video1 from './assets/book .webp'
import award2 from './assets/heroimages2.webp'
import { useLocation } from 'react-router-dom';
// import award3 from './assets/heroimages3.png'
// import add1 from './assets/add1.mp4'
// import add1 from './assets/add1.mp4'
import bookimage from './assets/herooimage.webp'
import testimonialsImg from './assets/testimonials (1).webp'
import thought from './assets/container.png'
import image10 from './assets/background.webp'
// import add1 from './assets/add1.png'
import add2 from './assets/section23.webp'
import add3 from './assets/img.webp'
// import backimg from './assets/back_img.jpg'
import logo from './assets/logo.webp'
import section from './assets/Section.webp'
// import bookimageFull from './assets/Frame 40011.png'
import imagetext from './assets/countrytext.webp'
// import threads from './assets/image 135.png'
// import award1 from '../assets/Icon Of UAE 1.png'
// import award2 from '../assets/heroimages2.png'
import award3 from './assets/Awards/40 Under 40 – 2024.webp'
import award4 from './assets/Awards/Business Icons of the Year 2025.webp'
import award5 from './assets/Awards/Indo Global Awards 2025.webp'
import award6 from './assets/Awards/Most Influential CEOs 2025 Awards.webp'
import award7 from './assets/Awards/uni.webp'
import award8 from './assets/Awards/super30.webp'
import award9 from './assets/Awards/leader.webp'
import award10 from './assets/Awards/businesleader.webp'
import award11 from './assets/Awards/world.webp'

import bookshadowimg from './assets/img (11).webp'
import {
  Check,
  Globe,
  Target,
  Briefcase,
  FileText,
  TrendingUp,
  Play,
  BookOpen,
  Plus,
  CheckCircle2,
  Award,
  Users,
  Zap,
  X,
  Rocket,
  Settings2,
  Section,
  Star,
  Building2,
  ChartBarIcon,
  ChartArea,
} from "lucide-react";

export default function Landing_page() {
  
  const [currentIndex, setCurrentIndex] = useState(0);
const [openIndex, setOpenIndex] = useState(null);
   const location = useLocation();
  const params = new URLSearchParams(location.search);
  
  // const [pricing, setPricing] = useState(() => {
  //   const saved = localStorage.getItem("userPricing");
  //   return saved ? JSON.parse(saved) : { symbol: "$", amount: "4.99", discount: "9.99" };
  // });
  const reference = params.get("reference") || "direct";
const utm_source = params.get("utm_source") || sessionStorage.getItem("utm_source") || null;
const utm_medium = params.get("utm_medium") || sessionStorage.getItem("utm_medium") || null;
const utm_campaign = params.get("utm_campaign") || sessionStorage.getItem("utm_campaign") || null;
const utm_content = params.get("utm_content") || sessionStorage.getItem("utm_content") || null;
const ref = sessionStorage.getItem("reference") || "direct";

// 📌 STORE IN SESSION
sessionStorage.setItem("reference", reference);
if (utm_source) sessionStorage.setItem("utm_source", utm_source);
if (utm_medium) sessionStorage.setItem("utm_medium", utm_medium);
if (utm_campaign) sessionStorage.setItem("utm_campaign", utm_campaign);
if (utm_content) sessionStorage.setItem("utm_content", utm_content);
  // const [pricing, setPricing] = useState({ symbol: "$", amount: "1.12" });
  const [timeLeft, setTimeLeft] = useState({
    hours: 7,
    minutes: 30,
    seconds: 23,
  });
  const items = [
    {
      title: "Mastering Lazy Leadership",
      bullets: [
        "Core principles of smart, efficient leadership",
        "How to shift from overworking to strategic thinking",
        "Building a CEO mindset that drives sustainable growth"
      ],
      position: "top-left"
    },
    {
      title: "The Art of Smart Delegation",
      bullets: [
        "Frameworks for transferring responsibility",
        "How to delegate without losing control",
        "Turning team members into accountable leaders"
      ],
      position: "top-right"
    },
    {
      title: "Building a Self-Managing Team",
      bullets: [
        "Creating a culture of ownership and trust",
        "Developing a second line of leadership",
        "Empowering teams to make decisions independently"
      ],
      position: "mid-left"
    },
    {
      title: "Systems That Scale Your Business",
      bullets: [
        "Designing processes and SOPs that run without you",
        "Reducing dependency on the CEO",
        "Automating operations for speed and consistency"
      ],
      position: "mid-right"
    },
    {
      title: "Eliminating CEO Bottlenecks",
      bullets: [
        "Identifying where you slow the business down",
        "Techniques to free yourself from daily tasks",
        "Fast, structured decision-making frameworks"
      ],
      position: "bottom-center"
    },
  ];
 
  const awardsRow1 = [
        { img: award1, label: "Iconic Power Couple of the UAE 2025 by the India Today Group" },
        { img: award2, label: "The Economic Times Indo Global Leaders 2025" },

    ];

    const awardsRow2 = [
        { img: award3, label: "40 Under 40 – 2024" },
        { img: award4, label: "Business Icons of the Year 2025" },
        { img: award5, label: "The Economic Times Indo Global Leaders Award 2025" },
        { img: award6, label: "Most Influential CEOs 2025 Award" },
        { img: award7, label: "PhD in Guerrilla Marketing" },
        { img: award8, label: "The Super 30 Visionary Leaders To Watch in 2025" },
        { img: award9, label: "The Leader Behind An Admirable Company 2025" },
        { img: award10, label: "UAE Business Leader of the Year 2025" },
        { img: award11, label: "World Class Visionaries: Leadership Beyond Borders" },
    ];
const testimonials = [
    {
      quote: "Delegation used to scare me. Now it's my biggest strength. The framework helped me transition from a confident and responsible team. Our execution speed and productivity have doubled.",
      name: "Rohit Mehra",
      title: "CEO",
      location: "India"
    },
    {
      quote: "Every chapter pushes you to grow as a leader, not a manager. The book is loaded with practical insights that actually work. My entire team runs smoother ever since during my absence.",
      name: "Umesh Desai",
      title: "Co-founder",
      location: "US"
    },
    {
      quote: "Finally... a book that teaches CEOs how to actually step back and trust their teams. I enjoyed myself. After reading this book, my team now runs operations without me. I feel lighter, focused, and more strategic.",
      name: "Priya Sharma",
      title: "Entrepreneur",
      location: "UAE"
    }
  ];

  const links = [
    {
      id: 1,
      link: "About the Book",
      src: "#about-book",
    },
    {
      id: 2,
      link: "About the Author",
      src: "#about-author",
    },
    {
      id: 3,
      link: "Reader Reviews",
      src: "#reader-reviews",
    },
    {
      id: 4,
      link: "FAQs",
      src: "#faqs",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const featuresLeft = [
    "Uncovers how overwork keeps CEOs trapped in operations instead of driving growth.",
    "Reveals the leadership mindset shift needed to move from manager to visionary CEO.",
    "Shows how to build a high-ownership team that takes responsibility and executes independently.",
  ];

  const featuresRight = [
    "Explains why delegating smarter is the foundation of sustainable scaling.",
    "Breaks down how systems and processes can make your business run without constant supervision.",
    "Highlights practical frameworks to reduce stress, eliminate bottlenecks, and accelerate decision-making.",
  ];
  const faqs = [
    {
      question: "What is The Lazy CEO book about?",
      answer:
        "The Lazy CEO is a practical guide that teaches leaders how to build companies that thrive without their constant involvement. It shows how to escape daily firefighting, create empowered teams, and run a business that grows sustainably while giving you more freedom and clarity.",
    },
    {
      question: "Who should read this book?",
      answer:
        "This book is for entrepreneurs, founders, CEOs, business owners, and senior managers who feel overwhelmed by operations and want to lead with more impact while doing less of the busywork.",
    },
    {
      question: "Is this book only for CEOs of large companies?",
      answer:
        "Not at all, The principles apply to businesses of all sizes from startups to established companies. Whether you lead a small team or a fast-growing organization, the frameworks inside will help you simplify operations and scale smarter.",
    },
    {
      question: "What key problems does the book help solve?",
      answer:
        "Absolutely, The book simplifies complex financial concepts into clear, practical insights, making it accessible to readers of all experience levels.",
    },
    {
      question: "Does the book include real-world examples?",
      answer:
        "Yes, The book is filled with real case studies, examples, and practical insights from leaders who transformed their companies by applying these methods.",
    },
    {
      question: "Will this help me delegate more effectively?",
      answer:
        "Absolutely. Delegation is a major theme. The book shows you how to empower your team, create accountability, and build systems so work gets done reliably without your constant oversight.",
    },
    {
      question: "Is this suitable for new entrepreneurs?",
      answer:
        "Yes in fact, it can help new entrepreneurs avoid years of unnecessary struggle. It provides a clear roadmap for building a business that doesn’t depend entirely on you, right from the start.",
    },
  ];
  const COLORS = {
    gold: "#5B3EA8",
    goldLight: "linear-gradient(180deg, #1E466F 0%, #0D2C4B 100%)",
    gradient: 'rgba(30, 70, 111, 0.05)',
    goldGradient: "#5B3EA80D",
    white: "#fff",
    textDark: "#151515",
    textBody: "rgba(13,13,13,1)",
    background: "#fff",
    buttonShadow: "0 3px 8px rgba(29,26,11,0.13)",
    featureShadow: "0 1px 4px rgba(0,0,0,0.04)",
  };
  const chapters = [
    {
      number: "01",
      title: "Recognise That You Can’t Do Everything Alone",
      description:
        "Learn why doing every task yourself slows growth and how to break free.",
    },
    {
      number: "02",
      title: "Understand Delegation as a Strength, Not a Weakness",
      description:
        "Shift your mindset to empowering others instead of holding all responsibility.",
    },
    {
      number: "03",
      title: "Build Trust in Your Team",
      description:
        "Unlock faster execution and higher ownership by cultivating real trust.",
    },
    {
      number: "04",
      title: "Focus on Results, Not Methods",
      description:
        "Stop micromanaging and allow your team to achieve outcomes their own way.",
    },
    {
      number: "05",
      title: "Delegate Decision-Making for Faster Execution",
      description:
        "Remove bottlenecks and enable swift, confident decisions across the organisation.",
    },
    {
      number: "06",
      title: "Build a Strong Second-in-Command",
      description:
        "Develop leaders who can run operations and support the company’s long-term vision.",
    },
    {
      number: "07",
      title: "Create Standard Operating Procedures (SOPs)",
      description:
        "Establish systems that reduce dependency on the CEO and increase consistency.",
    },
    {
      number: "08",
      title: "Make Meetings Shorter and More Effective",
      description:
        "Reclaim hours each week by implementing efficient, outcome-driven meetings.",
    },
    {
      number: "09",
      title: "Train Your Team to Think Like a CEO",
      description:
        "Encourage strategic thinking, accountability, and proactive leadership.",
    },
    {
      number: "10",
      title: "Stop Working in the Business Start Working on the Business",
      description:
        "Shift from day-to-day tasks to vision, growth, and long-term strategic leadership.",
    },
  ];

 const messages = [
  { text: "Limited Stock", icon: "🛒" },
  { text: "Fast Delivery", icon: "🚚" },
  { text: "Bestseller Book", icon: "⭐" },
  { text: "10,000+ Readers", icon: "📚" },
  { text: "Ships Worldwide", icon: "🌍" },
  { text: "Top Rated", icon: "🔥" },
  { text: "Entrepreneur's Pick", icon: "💼" },
  { text: "Instant eBook Access", icon: "⚡" }
];

const MarqueeContent = () => {
  return (
    <>
      {messages.map((item, index) => (
        <span
          key={index}
          className="inline-flex items-center text-white mx-6 font-medium hover:-translate-y-0.5  transition-transform whitespace-nowrap"
        >
          <span className="text-[20px]">{item.icon}</span>
          <span className="ml-2 font-semibold">{item.text}</span>
        </span>
      ))}
    </>
  );
};
 

  const CTA_button = () => {
    return (
      <div className="flex flex-wrap justify-center gap-4 mt-8 lg:mt-[50px] px-4">
        {/* Hardcopy Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          }
          className="
    flex items-center justify-center gap-2 cursor-pointer
    rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B]
    px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px]
    w-full sm:w-auto shadow-2xl animate-bounce
    border border-transparent
    transition-all duration-200

    hover:bg-white
    hover:from-white
    hover:to-[#FFCD9B]
    hover:text-[#1E466F]
    hover:border-[#1E466F]
  "
        >
          📘 Get Your Hard Copy Now
        </button>


        {/* eBook Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          }
          className="flex items-center justify-center gap-2 rounded-lg bg-white text-gradient-to-b from-[#1E466F] to-[#0D2C4B]  px-4 sm:px-6 py-3 text-[#1E466F] border border-[#1E466F] font-medium text-[16px] sm:text-[18px] hover:bg-[#0D2C4B] hover:text-white cursor-pointer transition-colors duration-200 w-full sm:w-auto
          box-shadow shadow-xl animate-bounce"
        >

          <span>📥 Get Your Digital Copy Now</span>
        </button>
      </div>
    );
  };
  const CTA_button2 = () => {
    return (
      <div className="flex flex-wrap justify-center gap-4 mt-8 lg:mt-[50px] px-4">
        {/* Hardcopy Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          }
          className="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-[#FFCD9B] px-4 sm:px-6 py-3 text-[#1E466F] font-medium text-[16px] sm:text-[18px] hover:bg-white transition-colors duration-200 w-full sm:w-auto box 
          box-shadow shadow-2xl animate-bounce"
        >
          📘 Get Your Hard Copy Now
        </button>

        {/* eBook Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          }
           className="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-[#FFCD9B] px-4 sm:px-6 py-3 text-[#1E466F] font-medium text-[16px] sm:text-[18px] hover:bg-white transition-colors duration-200 w-full sm:w-auto box 
          box-shadow shadow-2xl animate-bounce"
        >
          <span>📥 Get Your Digital Copy Now</span>
        </button>
      </div>
    );
  };

  const learnings = [
    {
      title: "The Core Principles Of Lazy Leadership:",
      body: "Learn how to lead with clarity, not chaos, and focus only on high-impact decisions.",
    },
    {
      title: "The Power Of Smart Delegation:",
      body: "Discover how to transfer responsibility without losing control and free up your time.",
    },
    {
      title: "Building A Self-Managing Team: ",
      body: "Understand how to create a culture where employees take ownership and lead proactively.",
    },
    {
      title: "Installing Systems That Run Without You:",
      body: "Learn how to design processes, SOPs, and structures that keep the business moving smoothly even in your absence.",
    },
    {
      title: "How To Eliminate CEO Bottlenecks:",
      body: "Master techniques to speed up decision-making, reduce dependencies, and empower your leadership team.",
    },
    {
      title: "The Mindset Shift From Manager To Visionary:",
      body: "Learn how to step back from daily operations and step into long-term strategy and innovation.",
    },
    {
      title: "Creating Sustainable, Stress-Free Growth:",
      body: "Understand how to scale your company using smarter systems instead of endless hustle.",
    },
    {
      title: "Practical Frameworks For Effective Leadership:",
      body: "Get real, actionable tools to improve accountability, communication, and team performance."
    }
  ];
  const features = [
    {
      title: "Break Free From Operational Overload",
      text: "Gain clarity on how to move from daily firefighting to high-level strategic leadership.",
      icon: Target,     // <— icon component here
    },
    {
      title: "Master The Power Of Smart Delegation",
      text: "Understand how to empower your team, reduce your workload, and speed up execution.",
      icon: Users,
    },
    {
      title: "Build A Self-Driven, Accountable Organisation",
      text: "Learn how to create a culture where people take ownership and lead without constant supervision.",
      icon: Building2,
    },
    {
      title: "Transform Your Business Into A System-Driven Machine",
      text: "Get practical frameworks to install processes and SOPs that run smoothly even without you.",
      icon: ChartArea,
    },
    {
      title: "Accelerate Growth Without Increasing Stress",
      text: "Discover how to scale sustainably by focusing on decisions that truly drive long-term impact.",
      icon: TrendingUp,
    },
  ];

  const whoisfor = [
    {
      icon: (
        <svg width="30" height="30" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.865844 44.1641C0.896578 42.0372 1.44526 39.9526 2.46115 38.103C3.53298 36.1785 5.07441 34.5786 6.93135 33.4633C8.78828 32.3481 10.8956 31.7565 13.0427 31.7478C17.3733 31.7712 21.465 34.2592 23.5855 38.1672C24.5896 40.0219 25.1256 42.1086 25.1439 44.2344M31.9473 2.89789L31.9559 0.0940337M41.1899 6.36926L43.413 4.76549M22.6772 6.31303L20.4606 4.69577M13.0575 25.7878C13.8767 25.81 14.692 25.6625 15.4553 25.3542C16.2187 25.0458 16.9148 24.5827 17.5028 23.9921C18.0907 23.4015 18.5586 22.6954 18.879 21.9151C19.1993 21.1349 19.3657 20.2963 19.3682 19.4487C19.3708 18.6011 19.2096 17.7615 18.894 16.9794C18.5783 16.1972 18.1147 15.4882 17.5304 14.8941C16.9461 14.2999 16.2528 13.8326 15.4913 13.5196C14.7298 13.2066 13.9155 13.0542 13.0961 13.0714C11.4904 13.105 9.96092 13.7872 8.83487 14.9719C7.70883 16.1567 7.07557 17.7501 7.07053 19.4114C7.06548 21.0726 7.68904 22.6698 8.80787 23.8614C9.92669 25.053 11.452 25.7445 13.0575 25.7878ZM38.6299 15.4843C38.6271 14.5589 38.4477 13.6433 38.1018 12.7899C37.7559 11.9365 37.2504 11.1622 36.6144 10.5115C35.9784 9.86083 35.2243 9.3465 34.3956 8.99808C33.5668 8.64965 32.6796 8.474 31.7849 8.48121C30.8906 8.50718 30.0099 8.71563 29.1936 9.09459C28.3772 9.47355 27.6413 10.0156 27.0279 10.6895C26.4146 11.3634 25.936 12.156 25.6196 13.0217C25.3032 13.8874 25.1553 14.8092 25.1842 15.7341C25.2463 16.971 25.6211 18.1693 26.2711 19.2093C26.9212 20.2494 27.8237 21.0947 28.8886 21.6609L28.8782 25.0802C28.8836 25.2813 28.9643 25.4724 29.1032 25.6132C29.2422 25.7539 29.4286 25.8334 29.6231 25.8348L34.1223 25.8484C34.3174 25.8491 34.5051 25.7712 34.6456 25.6312C34.7861 25.4912 34.8684 25.3001 34.875 25.0984L34.8856 21.6176C35.9871 21.04 36.917 20.165 37.5768 19.0852C38.2366 18.0054 38.5983 16.7612 38.6299 15.4843Z" stroke="#1E466F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Overworked Entrepreneurs",
      desc: "Break free from daily firefighting and reclaim time for strategy.",
      points: [
        "Reduce operational overload",
        "Build dependable teams",
        "Scale without burnout",
      ],
    },
    {
      icon: <svg width="30" height="30" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.9845 21.5295C11.943 21.9756 11.9221 22.4235 11.9219 22.8715C11.9219 29.1774 15.996 34.2887 21.0211 34.2887C26.0461 34.2887 30.1203 29.1774 30.1203 22.8715C30.1203 21.9387 30.0304 21.0316 29.8627 20.1641" stroke="#1E466F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M42.4725 49.11H30.75V34.0977H40.24V35.799H42.4725V49.11Z" stroke="#1E466F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M33.3211 31.3065H45.2185V46.3188M40.24 34.0961L42.4724 35.7975M33.1132 39.0978H39.8805M33.1132 42.3974H39.8805M33.1132 45.2845H39.8805M19.07 39.0978C19.07 39.0978 18.1022 43.9481 20.9213 43.9481C23.7404 43.9481 22.7734 39.0978 22.7734 39.0978M28.0938 44.8124L23.4876 46.5669M14.1902 15.1342C14.1902 15.1342 22.324 21.5464 22.625 17.0997C22.625 17.0997 26.9061 20.1657 29.8616 20.1657C35.0239 20.1657 29.7565 10.1123 20.9221 7.98565C18.3984 7.37987 12.9833 6.5719 12.9833 11.5784C12.9833 11.5784 6.87009 14.9867 11.9208 21.6882L11.9939 21.4191C12.2458 18.938 14.1902 15.1342 14.1902 15.1342Z" stroke="#1E466F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.72531 46.6304C5.72531 46.6304 4.12037 36.1582 13.75 36.1582C16.3115 37.8724 18.5054 39.0566 20.9722 39.0518H20.8719C23.3387 39.0566 25.5327 37.8724 28.0941 36.1582" stroke="#1E466F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28.0898 36.1582L23.5382 46.562L21.6002 43.9479M20.2352 43.9479L18.2973 46.562L13.7457 36.1582L10.5703 42.9925L18.1593 46.562L20.2352 43.9479Z" stroke="#1E466F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>,
      title: "Startup Founders",
      desc: "Move from doing everything yourself to leading with clarity.",
      points: [
        "Delegate effectively",
        "Install systems early",
        "Accelerate growth",
      ],
    },
    {
      icon: <Target className="w-7 h-7 text-[#1E466F]" />,
      title: "Small & Medium Business Owners",
      desc: "Transform a people-dependent business into a process-driven one.",
      points: [
        'Create SOPs',
        'Improve accountability',
        'Increase efficiency',
      ],
    },
    {
      icon: <Users className="w-7 h-7 text-[#1E466F]" />,
      title: "CEOs & Leadership Teams",
      desc: "Strengthen leadership depth and remove bottlenecks.",
      points: [
        "Build a second line of leaders",
        "Make faster decisions",
        "Improve organisational culture",
      ],
    },
    {
      icon: <svg width="30" height="30" viewBox="0 0 40 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.26562 2.52734H30.5885C34.1346 2.52734 35.9058 2.52734 37.0076 3.60982C38.1094 4.69229 38.1094 6.43237 38.1094 9.91623V20.9996C38.1094 24.4834 38.1094 26.2235 37.0076 27.306C35.9058 28.3885 34.1346 28.3885 30.5885 28.3885H17.4271M19.3073 10.8398H30.5885M4.26562 30.2357V22.8468C4.26562 21.1049 4.26562 20.2348 4.81653 19.6936C5.36743 19.1523 6.25301 19.1523 8.02604 19.1523H11.7865M4.26562 30.2357H11.7865M4.26562 30.2357V39.4718M11.7865 19.1523V30.2357M11.7865 19.1523H23.0677M11.7865 30.2357V39.4718" stroke="#1E466F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.7865 10.8409C11.7865 11.8208 11.3903 12.7605 10.6851 13.4533C9.97984 14.1461 9.02336 14.5354 8.02604 14.5354C7.02872 14.5354 6.07224 14.1461 5.36703 13.4533C4.66181 12.7605 4.26563 11.8208 4.26562 10.8409C4.26562 9.8611 4.66181 8.9214 5.36703 8.22856C6.07224 7.53572 7.02872 7.14648 8.02604 7.14648C9.02336 7.14648 9.97984 7.53572 10.6851 8.22856C11.3903 8.9214 11.7865 9.8611 11.7865 10.8409Z" stroke="#1E466F" strokeWidth="3" />
      </svg>,
      title: "Managers Transitioning to Leadership",
      desc: "Learn to think, operate, and act like a true CEO.",
      points: [
        "Shift to strategic thinking",
        'Lead with confidence',
        'Empower teams to take ownership',

      ],
    },
    {
      icon: <TrendingUp className="w-7 h-7 text-[#1E466F]" />,
      title: "Anyone Seeking Stress-Free, Sustainable Growth",
      desc: "Achieve more by working smarter, not harder.",
      points: [
        "Increase productivity",
        'Boost team performance',
        "Create long-term scalability",
      ],
    },
  ];
const TestimonialCard = ({ quote, name, title, location }) => (
  <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
    <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 flex-grow">
      "{quote}"
    </p>
    
    <div className="mt-auto">
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 justify-center items-center fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      
      <h3 className="font-bold text-gray-900 text-base md:text-lg mb-1">
        {name}
      </h3>
      <p className="text-gray-600 text-xs md:text-sm">
        {title}, {location}
      </p>
    </div>
  </div>
);
  return (
    <>
      {/* 🟡 Marquee Section */}
      <div className="overflow-hidden whitespace-nowrap bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] text-white shadow-md py-2 text-sm sm:text-base">
        <style>
          {`
          @keyframes heartbeat {
            0%, 100% { transform: scale(1); }
            25% { transform: scale(1.05); }
            50% { transform: scale(1); }
            75% { transform: scale(1.05); }
          }
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: inline-flex;
            animation: marquee 15s linear infinite;
          }

          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          @keyframes ripple {
            0% { transform: scale(0); opacity: 0.8; }
            100% { transform: scale(3); opacity: 0; }
          }
          .cta-dynamic {
            position: relative;
            overflow: hidden;
            background: linear-gradient(270deg, #fffeca, #fff97a, #fff559, #fffd69, #fffeca);
            background-size: 400% 400%;
            animation: gradientShift 6s ease infinite, float 3s ease-in-out infinite;
            color: #000;
            font-weight: 600;
            padding: 0.8rem 1.8rem;
            border-radius: 0.75rem;
            font-size: 1rem;
            transition: all 0.4s ease;
            box-shadow: 0 8px 20px rgba(255, 255, 80, 0.4);
            cursor: pointer;
          }
          .cta-dynamic:hover {
            transform: scale(1.05) translateY(-4px);
            box-shadow: 0 10px 30px rgba(255, 255, 150, 0.8);
          }
          .cta-dynamic::after {
            content: "";
            position: absolute;
            top: 50%;
            left: 50%;
            width: 20px;
            height: 20px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
            pointer-events: none;
          }
          .cta-dynamic:hover::after {
            animation: ripple 0.6s ease-out;
            opacity: 1;
          }
          .cta-text {
            animation: heartbeat 1s ease-in-out infinite;
            display: inline-block;
          }
          .cta-dynamic-footer {
            position: relative;
            overflow: hidden;
            background: linear-gradient(270deg, #FFD700, #FFD700, #fff559, #fffd69, #fffeca);
            background-size: 400% 400%;
            animation: gradientShift 6s ease infinite, float 3s ease-in-out infinite;
            color: #000;
            font-weight: 600;
            padding: 0.5rem 1.0rem;
            border-radius: 0.75rem;
            font-size: 1rem;
            transition: all 0.4s ease;
            box-shadow: 0 8px 20px rgba(255, 255, 80, 0.4);
            cursor: pointer;
          }
          .cta-dynamic-footer:hover {
            transform: scale(1.05) translateY(-4px);
            box-shadow: 0 10px 30px rgba(255, 255, 150, 0.8);
          }
          .cta-dynamic-footer::after {
            content: "";
            position: absolute;
            top: 50%;
            left: 50%;
            width: 20px;
            height: 20px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
            pointer-events: none;
          }
          .cta-dynamic-footer:hover::after {
            animation: ripple 0.6s ease-out;
            opacity: 1;
          }

          /* Mobile specific styles */
          @media (max-width: 1200px) {
            .cta-dynamic {
              padding: 0.7rem 2.8rem;
              font-size: 0.9rem;
            }
            .hero-buttons {
              flex-direction: column;
              gap: 12px;
            }
            .hero-buttons button {
              width: 100%;
              justify-content: center;

            }
            
 
    @keyframes scroll-right {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-20%);
      }
    }
    
    .scroll-right {
      animation: scroll-right 3s linear infinite;
    }

    .scroll-container:hover .scroll-right {
      animation-play-state: paused;
    }
  

          }
        `}
        </style>

        <div className="animate-marquee inline-flex whitespace-nowrap">
    {[...Array(3)].map((_, i) => (
      <MarqueeContent key={i} />
    ))}
  </div>
      </div>

      {/* HERO */}
      <section className="bg-gradient-to-b from-[#1E466F] to-[#0D2C4B]">
        <div className="lg:pl-15 p-5 lg:p-0 mx-auto 
    grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 
    gap-10 lg:gap-16 items-center">

          {/* Left Side */}
          <div className="text-white space-y-5 lg:-mt-6 sm: -mt-1 md:space-y-6 text-center md:text-left">

            <h1 className="
        text-[28px] sm:text-[34px] 
        md:text-[40px] 
        lg:text-[40px]  xl:-mt-18
        font-bold leading-snug md:mt-15">
              Turn Your Business Into a Self-Managing
              <span className="text-[#FFCD9B]"> Growth Machine</span>
            </h1>

            <p
              className="text-sm sm:text-[16px] md:text-[18px] lg:text-[18px]
        text-[#FFFFFFD1] w-full max-w-[638px] 
        mx-auto md:mx-0"
              style={{ letterSpacing: "-0.45px" }}
            >
              Learn the Systems, Delegation Frameworks, and Leadership Secrets That Transform Overworked Founders into Truly Strategic CEOs.

            </p>

            {/* CTA Buttons */}
            <div class="
          flex flex-wrap justify-center md:justify-start 
          gap-7 mt-10 w-full px-2 sm:px-4 
          lg:mr-10 lg:pl-1 lg:pr-0"><button  onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center gap-2 cursor-pointer rounded-lg bg-[#FFCD9B] hover:text-[#FFCD9B] hover:border-[#FFCD9B] hover:bg-[#1E466F] px-6 py-3 
      text-[#1E466F] font-medium text-[16px] sm:text-[18px] hover:bg-[#1E466F] 
      transition-colors duration-200 shadow-xl animate-bounce w-full sm:w-auto">📘 Get Your Hard Copy Now</button><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center gap-2 rounded-lg bg-[#FFCD9B] hover:text-[#FFCD9B]  hover:bg-[#1E466F] px-6 py-3
      text-[#1E466F] border border-[#1E466F] font-medium text-[16px] 
      sm:text-[18px] hover:bg-[#0D2C4B] hover:text-[#FFCD9B] cursor-pointer 
      transition-colors duration-200 shadow-xl animate-bounce w-full sm:w-auto">📥 Get Your Digital Copy Now</button></div>

            <div className="mt-10 md:mt-12 lg:mt-0 lg:mr-20 lg:-ml-8 
    flex flex-row flex-wrap items-center justify-center gap-4">

              <span
                className="bg-[#7B4BB61A] text-[#FFCD9B] 
    w-full sm:w-full md:w-full lg:w-[189px]
    h-[50px] text-[16px] py-3 px-6 
    rounded-[12px] flex items-center justify-center gap-2"
                style={{ lineHeight: "40px" }}
              >
                <Award className="w-4 h-4" /> Bestseller 2025
              </span>

              <span 
                className="bg-[#7B4BB61A] text-[#FFCD9B] 
    w-full sm:w-[full] md:w-full lg:w-[189px]
    h-[50px] text-[16px] py-3 px-6 
    rounded-[12px] flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" /> 5,000+ Readers
              </span>

              <span
                className="bg-[#7B4BB61A] text-[#FFCD9B] 
    w-full sm:w-full md:w-full lg:w-[189px]
    h-[50px] text-[16px] py-3 px-6 
    rounded-[12px] flex items-center justify-center gap-2 md: -mt-2 md: mb-0"
              >
                ★ 4.5 Reviews
              </span>
            </div>





          </div>

          {/* Right Side */}
         {/* Right Side */}
<div className="hidden md:flex lg:flex justify-center md:justify-end items-center w-full h-full md:mx-5">
  <img loading = "lazy"
    src={book}
    alt="The Lazy CEO Book"
    className="
      w-full
      h-full
      object-contain md:object-cover
      drop-shadow-2xl transition-transform duration-300 
    "
  />
</div>



        </div>
      </section>


      {/* Worked With strip */}
     

      {/* WHAT IS BOOK ABOUT */}
      <section id='about-book'>
        <div
          className="w-full text-center py-10 md:py-16 lg:py-20 xl:py-14"
          style={{ background: COLORS.background }}
        >
          {/* Heading */}
          <div className="mb-4">
            <h2
              className="font-inter font-bold text-[1.8rem] leading-tight px-4 md:text-[40px] lg:text-[40px]"
              style={{ color: COLORS.textDark }}
            >
              What Is{" "}
              <span className="bg-gradient-to-r from-[#1E466F] to-[#0D2C4B] bg-clip-text text-transparent font-inter font-bold">
                The Lazy CEO
              </span>{" "}
              <span style={{ color: COLORS.textDark }}>Book All About?</span>
            </h2>
          </div>

          {/* Subheading */}
          <div className="w-full px-4 mb-8 md:mb-10 flex justify-center">
            <p
              className="bf-subheading font-inter font-normal text-[1rem] leading-[1.4] md:text-[18px] md:leading-[28px] lg:text-[18px] lg:leading-[28px] max-w-[898px]"
              style={{ color: COLORS.textBody }}
            >
              The Lazy CEO is not about doing less. It’s about doing only what truly
              matters and letting your systems, leaders, and team handle the rest.
            </p>
          </div>

    {/* Features & Book Layout */}
{/* Features & Book Layout */}
<div
  className="
    flex flex-col items-center justify-center gap-4 px-4
    md:flex-row md:gap-6
    max-w-[1120px] mx-auto
    mb-16 sm:mb-20 md:mb-24 lg:mb-0 lg: mt-20
  "
>
  {/* Left Feature List */}
  <div className="flex flex-col items-stretch text-justify md:items-end w-full md:flex-1 gap-3">
    {featuresLeft.map((feature, idx) => (
      <p
        key={idx}
        className="
          flex items-start w-full 
          rounded-[16px] border-l-4 
          px-3 py-3 md:py-4 shadow-md text-justify
        "
        style={{
          background: COLORS.goldGradient,
          borderLeftColor: "rgba(13, 44, 75, 1)",
          boxShadow: COLORS.featureShadow,
          fontFamily: "Inter, sans-serif",
          color: COLORS.textBody,
        }}
      >
        <span
          className="
            flex items-center justify-center 
            rounded-full mr-3 mt-1 md:mr-4 ml-1 
            text-white font-bold 
            text-[12px] md:text-[16px] 
            w-5 h-5 md:w-6 md:h-6 flex-shrink-0
          "
          style={{ background: COLORS.goldLight }}
        >
          ✔
        </span>
        <span className="text-[14px] text-justify leading-[1.35] md:text-[17px]" style={{wordSpacing: 'normal'}}>
          {feature}
        </span>
      </p>
    ))}
  </div>

  {/* Book Image */}
  <div className="w-full md:w-auto flex justify-center items-center">
    <img loading = "lazy"
      src={bookimage}
      alt="The Lazy CEO Book - About Section"
      className="
        rounded-[18px] object-cover
        w-[140px] h-[240px]
        sm:w-[180px] sm:h-[300px]
        md:w-[200px] md:h-[325px]
        lg:w-[260px] lg:h-[400px] xl:h-[490px] xl:-mt-20 lg: -mt-9
      "
    />
  </div>

  {/* Right Feature List */}
  <div className="flex flex-col items-stretch md:items-start w-full md:flex-1 gap-3">
    {featuresRight.map((feature, idx) => (
      <p
        key={idx}
        className="
          flex items-start w-full 
          rounded-[16px] border-l-4 
          px-3 py-3 md:py-4 shadow-md text-left
        "
        style={{
          background: COLORS.goldGradient,
          borderLeftColor: "rgba(13, 44, 75, 1)",
          boxShadow: COLORS.featureShadow,
          fontFamily: "Inter, sans-serif",
          color: COLORS.textBody,
        }}
      >
        <span
          className="
            flex items-center justify-center 
            rounded-full mr-3 mt-1 md:mr-4 ml-1
            text-white font-bold 
            text-[12px] md:text-[18px] 
            w-5 h-5 md:w-6 md:h-6 flex-shrink-0
          "
          style={{ background: COLORS.goldLight }}
        >
          ✔
        </span>
        <span className="text-[14px] leading-[1.35] text-justify md:text-[17px]">
          {feature}
        </span>
      </p>
    ))}
  </div>
</div>



          {/* CTA Buttons */}
         <div  class="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-5 mt-5 lg:mt-[40px] px-4 max-w-4xl mx-auto"><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-white font-medium text-base md:text-lg w-full sm:w-auto shadow-2xl animate-bounce border border-transparent transition-all duration-200 hover:bg-white hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] hover:border-[#1E466F]">📘 Get Your Hard Copy Now</button>
          <button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-[#fff] border border-[#1E466F] font-medium text-base md:text-lg hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] cursor-pointer transition-colors duration-200 w-full sm:w-auto shadow-xl animate-bounce"><span>📥 Get Your Digital Copy Now</span></button></div>
        </div>
      </section>


      {/* AUTHOR SECTION */}
      <div className="ml-0 lg:ml-[5px] xl:ml-[155px]   lg:-mt-35" id='about-author'>
        <section className="py-0 bg-white px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="flex flex-col  lg:flex-row justify-between items-center gap-8">

              {/* Text content */}
              <div className="space-y-6 w-full lg:w-[50%]  text-center md:text-left">
                <h2 className="font-ibmplex  font-bold leading-tight text-black text-[35px]  sm:text-[40px] md:text-[40px] lg:text-[40px] w-full lg:w-[590px] mt-10 mx-auto lg:mx-0">
                  <span className="bg-[#fff] px-0 ml-2  sm:text-center ">
                    Meet The <span className="text-[#1E466F]">Visionary</span> Behind
                  </span>
                  <span className="bg-[#fff] sm:ml- px-2 block  w-fit mx-auto md:mx-0">
                     The Book
                  </span>
                </h2>

                <h3 className="text-[18px] ml-3 sm:text-[22px] md:text-[27px] font-bold text-[#1E466F]">
                  Dr. Dhiraj Jain
                </h3>

               <ul className="list-disc pl-5 sm:pl-6 space-y-3 text-[14px] sm:text-[16px] md:text-[18px] text-justify max-w-[700px] mx-auto md:mx-0">
  <li>
    He is a transformative <strong>Business mentor, Entrepreneur, and Philanthropist</strong>, widely recognised for his influence across real estate, technology, and leadership development. With <strong>20+ years of experience</strong>, he has helped countless businesses achieve sustainable growth through strategic thinking and innovation.
  </li>

  <li>
  As{" "}
  <strong>
    Founder & Chairman of {" "}
    <span className="inline-flex items-center whitespace-nowrap ">
      <span className='mt-0.5' style={{fontFamily: 'Nonito'}}>1</span>
      <span>XL,</span>
    </span>
  </strong>{" "}
  he empowers entrepreneurs with <strong>Proven business models, Mentorship systems</strong>, and{" "}
  <strong>Growth frameworks</strong>, enabling them to turn ideas into scalable enterprises.
</li>


  <li>
    He holds a <strong>PhD in Guerrilla Marketing for Real Estate</strong> and has authored <strong>multiple influential books</strong> on leadership, strategy, and business evolution.
  </li>
</ul>

              </div>

              {/* Image */}
              <div className="flex justify-center lg:justify-end mb-5 lg:mb-0 w-full lg:w-auto -mt-3 sm:-mt-2">
                <img loading = "lazy"
                  src={img3}
                  alt="Author - Dhiraj Jain"
                  className="w-[340px] sm:w-[300px]  md:w-[380px] lg:w-[589px] h-auto lg:h-[793px] max-w-full -mt-5"
                />
              </div>

            </div>
          </div>
        </section>
      </div>


      {/* Beyond the Book */}
      <section className="bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] py-10 px-4 sm:px-6 lg:px-16 xl:px-30 min-h-[420px]">
        {/* Heading */}
        <h2 className="text-[22px] text-center sm:text-[28px] lg:text-[40px] text-[#FFCD9B] font-bold px-4">
          Beyond the Book: A Legacy of Impact
        </h2>

        <div className="mx-auto py-8 text-justify px-2 sm:px-6">
          <p className="w-full max-w-[1259px] text-[15px] sm:text-[17px] lg:text-[18px] text-white leading-relaxed mx-auto">
            Dr. Dhiraj Jain has been honoured with prestigious recognitions such as
            <span className="font-bold text-[#FFCD9B]"> The Economic Times Indo Global Leaders Award, </span>
            being listed among the
            <span className="font-bold text-[#FFCD9B]"> Most Influential CEOs, </span>
and receiving 
            <span className="font-bold text-[#FFCD9B]"> The Iconic Power Couple of the UAE award by India Today Group,</span> a testament to his leadership, vision, and industry-defining
            contributions.

            Through <span className="font-bold text-[#FFCD9B]"><span style={{fontFamily: 'Nonito'}}>1</span>XL</span> and the
            <span className="font-bold text-[#FFCD9B]"> Jainam Jivika Foundation (JJF), </span>
            he leads initiatives focused on education, healthcare, sustainability, entrepreneurship,
            and community upliftment. His mission extends beyond business success, it is about creating
            meaningful, long-lasting positive change.
          </p>

          <p className="text-[16px] sm:text-[18px] lg:text-[20px] text-white text-center font-bold mt-6">
            Follow his journey and insights on
            <a className=" text-white ml-1">@DhirajJain<span style={{fontFamily: 'Nonito'}}>1</span>XL</a>
          </p>
        </div>

        {/* Social icons */}
        <center className="flex flex-wrap justify-center gap-3 lg:gap-5 lg:mt-5">
          {/* ... social links unchanged ... */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2 pb-2 sm:-mt-6">
            {/* Social media icons */}
            <a
              href="https://www.instagram.com/DhirajJain1xl/"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                Instagram
              </span>
              <svg
                className="w-4 h-4 lg:w-5 lg:h-5"
                fill="white"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* Other social icons remain the same with responsive sizing */}
            <a
              href="https://www.linkedin.com/company/DhirajJain1xl/"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                LinkedIn
              </span>
              <svg
                className="w-4 h-4 lg:w-5 lg:h-5"
                fill="white"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

            <a
              href="https://www.facebook.com/DhirajJain1xl/"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                Facebook
              </span>
              <svg
                className="w-4 h-4 lg:w-5 lg:h-5"
                fill="white"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/@DhirajJain1xl"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                YouTube
              </span>
              <svg
                className="w-4 h-4 lg:w-5 lg:h-5"
                fill="white"
                viewBox="0 0 24 24"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            <a
              href="https://x.com/DhirajJain1xl"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="X"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                X
              </span>
              <svg
                className="w-4 h-4 lg:w-5 lg:h-5"
                fill="white"
                viewBox="0 0 24 24"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>


             <a
                        href="https://www.threads.com/@dhirajjain1xl"
                        className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Threads"
                    >
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                            Threads
                        </span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="30"
                            height="30"
                            viewBox="0 0 16 16"
                        >
                            <path
                                fill="#fff"
                                d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                            />
                        </svg>
                    </a>

            <a
              href="https://www.pinterest.com/DhirajJain1xl/"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="Pinterest"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                Pinterest
              </span>
              <svg
                className="w-4 h-4 lg:w-5 lg:h-5"
                fill="white"
                viewBox="0 0 24 24"
              >
                <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </center>
      </section>
  <style>
                {`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .marquee-track {
            display: flex;
            width: max-content;
            animation: marquee 30s linear infinite;
          }

          .marquee-container:hover .marquee-track {
            animation-play-state: paused;
          }
        `}
            </style>

      {/* Awards Section */}
      <section className="py-12 bg-white px-4 sm:px-6 lg:px-8 mt-2">
                <div className="mx-auto max-w-7xl">
                    <div className="space-y-8">
                        {/* First Row - Static (centered) */}
                        <div className="overflow-hidden py-8">
                            <div className="flex justify-center gap-6 md:gap-8 px-4 flex-wrap">
                                {awardsRow1.map((award, idx) => (
                                    <div
                                        key={`award-row1-${idx}`}
                                        className="flex-shrink-0 w-full max-w-[360px] sm:w-[360px]"
                                    >
                                        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                                            <div className="h-[240px] md:h-[260px] lg:h-[280px] flex items-center justify-center bg-gray-50">
                                                <img
  loading="lazy"
  src={award.img}
  alt={`${award.label} – Dr Dhiraj Jain The Growth Playbook award`}
  className="w-full h-full object-contain"
/>

                                            </div>
                                            <div className="bg-white px-4 py-4">
                                                <p className="text-[14px] md:text-[16px] font-semibold text-[#1E466F] text-center">
                                                    {award.label}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Second Row - Infinite marquee with all 9 images */}
                        <div className="marquee-container overflow-hidden w-full py-4">
                            <div className="marquee-track gap-8">
                                {[...Array(2)].map((_, setIndex) => (
                                    <React.Fragment key={setIndex}>
                                        {awardsRow2.map((award, idx) => (
                                            <div
                                                key={`row2-${setIndex}-${idx}`}
                                                className="flex-shrink-0 w-[260px] sm:w-[300px] md:w-[340px] lg:w-[360px]"
                                            >
                                                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                                                    <div className="h-[220px] md:h-[240px] lg:h-[260px] flex items-center justify-center bg-gray-50">
                                                       <img
  loading="lazy"
  src={award.img}
  alt={`${award.label} – Dr Dhiraj Jain The Growth Playbook award`}
  className="w-full h-full object-contain"
/>

                                                    </div>
                                                    <div className="bg-white px-4 py-4">
                                                        <p className="text-[14px] md:text-[14px] font-semibold text-[#1E466F] text-center">
                                                            {award.label}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>

          {/* CTA Button */}
          <div className="mt-0 mb-5 flex justify-center">
            <div class="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-5 mt-5 lg:mt-[40px] px-4 max-w-4xl mx-auto"><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-white font-medium text-base md:text-lg w-full sm:w-auto shadow-2xl animate-bounce border border-transparent transition-all duration-200 hover:bg-white hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] hover:border-[#1E466F]">📘 Get Your Hard Copy Now</button>
          <button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-[#fff] border border-[#1E466F] font-medium text-base md:text-lg hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] cursor-pointer transition-colors duration-200 w-full sm:w-auto shadow-xl animate-bounce"><span>📥 Get Your Digital Copy Now</span></button></div>
          </div>
        </div>
      </section>



      {/* Testimonials */}
      <section className="w-full -mt-7 py-0 sm:py-16 lg:py-20 xl:py-2 px-4 sm:px-6 lg:px-8" id='reader-reviews'>
       

          {/* Testimonials Image */}
          <div class="max-w-5xl mx-auto text-center"><h2 class="text-2xl md:-mt-14 xl:mt-0  sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">What People Are Saying About</h2>
          <h3 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E466F] mt-1">The Lazy CEO <span class="text-black">Book?</span></h3><p class="text-[#0D0D0D] mt-3 mb-10 sm:mt-4 max-w-[677px] text-sm sm:text-base md:text-lg mx-auto mb-2">
           Hear from readers who are transforming their leadership approach, scaling their businesses effectively, and achieving sustainable growth.
</p><div class="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
  <div class="bg-white shadow-lg p-8 rounded-lg text-center flex flex-col h-full">
<p
  className="text-[16px] md:text-[18px] text-gray-700 leading-relaxed mb-6 border-t-2 border-[#1E466F] pt-6 text-justify tracking-tight"
  style={{
    textJustify: 'inter-word',
    hyphens: 'auto'
  }}
>

  “Delegation used to scare me. Now it’s my biggest strength. The frameworks in this book helped me build a confident and responsible team. Our execution speed and productivity have doubled.”
</p>
    <div>
      <div class="flex justify-center mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg></div><h3 class="font-bold text-gray-900 text-lg">Rohit S</h3><p class="text-gray-500 text-sm">Founder &amp; CEO</p></div></div><div class="bg-white shadow-lg p-8 rounded-lg text-center flex flex-col h-full">
        <p
  className="text-[16px] md:text-[18px] text-gray-700 leading-relaxed mb-6 border-t-2 border-[#1E466F] pt-6 text-justify tracking-tight"
  style={{
    textJustify: 'inter-word',
    hyphens: 'auto'
  }}
>
“Every chapter pushes you to grow as a leader, not a manager. The book is loaded with practical insights that actually work. My business now runs smoothly even during my absence.”</p><div><div class="flex justify-center mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg></div><h3 class="font-bold text-gray-900 text-lg">Ayesha M</h3>
<p class="text-gray-500 text-sm">Entrepreneur &amp; Coach</p></div></div><div class="bg-white shadow-lg p-8  rounded-lg text-center flex flex-col h-full"><p
  className="text-[16px] md:text-[18px] text-gray-700 leading-relaxed mb-6 border-t-2 border-[#1E466F] pt-6 text-justify tracking-tight"
  style={{
    textJustify: 'inter-word',
    hyphens: 'auto'
  }}
>
“Finally… a book that teaches CEOs how to actually step back and scale. I was stuck doing everything myself. After reading this book, my team now runs operations without me. I feel lighter, focused, and more strategic.”                            </p><div><div class="flex justify-center mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star fill-yellow-400 text-yellow-400" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg></div><h3 class="font-bold text-gray-900 text-lg">Kunal P</h3><p class="text-gray-500 text-sm">Small Business Owner</p></div></div></div></div>
       

        {/* CTA Button */}
        <div  class="flex flex-col md:mt-12 sm:flex-row flex-wrap justify-center gap-4 md:gap-5 mt-5 lg:mt-[40px] px-4 max-w-4xl mx-auto">
          <button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-white font-medium text-base md:text-lg w-full sm:w-auto shadow-2xl animate-bounce border border-transparent transition-all duration-200 hover:bg-white hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] hover:border-[#1E466F]">📘 Get Your Hard Copy Now</button>
          <button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-[#fff] border border-[#1E466F] font-medium text-base md:text-lg hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] cursor-pointer transition-colors duration-200 w-full sm:w-auto shadow-xl animate-bounce"><span>📥 Get Your Digital Copy Now</span></button></div>
      </section>


      {/* What You Will Learn */}
      <section className="bg-[#fff] py-8 md:py-0 lg:py-12 px-4 sm:px-6 lg:px-8 xl:-mt-10 lg:-mt-20 ">
        <center>
          <h2 className="text-2xl md:-mt-5 lg:mb-10 xl:mt-0 sm:text-3xl lg:text-4xl font-bold text-center text-[#000] leading-snug">
            What You Will Learn In
            <br />
            <span className="text-[#1E466F]">
              The Lazy CEO <span className='text-black'>Book?</span>
            </span>
          </h2>
        </center>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row   items-center  gap-8 lg:gap-10 mt-8 lg:mt-5 mr-0">
          {/* Left scrollable content */}
          <div
            className="flex-1 h-[350px] lg:h-[400px] overflow-y-auto w-full
  scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100   xl:mt-10
  hover:scrollbar-thumb-gray-400 scrollbar-thumb-rounded-full scrollbar-track-rounded-full"
          >
            <div className="flex flex-col gap-4 px-4 lg:gap-5">
              {learnings.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                >
                  <div className="mt-1 bg-gradient-to-r from-[#1E466F] to-[#0D2C4B]  p-1 rounded-2xl flex-shrink-0">
                    <Check className="text-[#fff] w-4 h-4" />
                  </div>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed text-left">
                    <span className="font-bold">{item.title}</span> {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Book Image */}
          <div className="flex-1 flex justify-center   lg:justify-end sm: -mt-2 -mb-14  ">
            <img 
              src={bookshadowimg}
  alt="The Lazy CEO Book by Dr Dhiraj Jain showing business growth and entrepreneurship strategies"             
   className="max-w-full h-auto md:h-[400px]  lg:h-[452px] w-[517.3910217285156px] ml-25 md:ml-30 lg:ml-0 xl:ml-0 drop-shadow-xl mr-25 mt-2"
            />
          </div>
        </div>
        <div class="flex flex-col xl:mt-20  sm:flex-row flex-wrap justify-center gap-4 md:gap-5 mt-24 lg:mt-[60px] px-4 max-w-4xl  mx-auto"><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-white font-medium text-base md:text-lg w-full sm:w-auto shadow-2xl animate-bounce border border-transparent transition-all duration-200 hover:bg-white hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] hover:border-[#1E466F]">📘 Get Your Hard Copy Now</button><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-[#fff] border border-[#1E466F] font-medium text-base md:text-lg hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] cursor-pointer transition-colors duration-200 w-full sm:w-auto shadow-xl animate-bounce"><span>📥 Get Your Digital Copy Now</span></button></div>
      </section>

      {/* Who Is For Section */}
      <section className="bg-[#1E466F0D] py-10 md:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-tinos font-bold text-[28px] sm:text-[34px] md:text-[36px] lg:text-[40px] leading-[40px] sm:leading-[50px] md:leading-[54px] lg:leading-[60px] tracking-normal text-center">
          Who is{" "}
          <span className="text-[#1E466F]">The Lazy CEO</span>{" "}
        </h2>
        <h2 className="font-tinos font-bold text-[28px] sm:text-[34px] md:text-[36px] lg:text-[40px] leading-[40px] sm:leading-[50px] md:leading-[54px] lg:leading-[60px] tracking-normal text-center">
          <span className="text-[#1E466F]"></span>Book For?
        </h2>

        {/* Grid */}
        <div className="mt-8 lg:mt-12 grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto">
          {whoisfor.slice(0, 6).map((item, idx) => (
            <div
              key={idx}
              className="bg-white border-l-4 border-[#1E466F] border-opacity-20 rounded-xl p-5 sm:p-6 md:p-7 text-left shadow-xl hover:shadow-md transition-all duration-300 w-full h-auto"
            >
              <div className="flex items-start gap-3 mb-3 sm:mb-4">
                <div className="p-2 bg-[#eceaf2] rounded-lg flex-shrink-0">{item.icon}</div>
                <div className="flex flex-col flex-1">
                  <h3 className="font-semibold text-base sm:text-lg md:text-xl text-[#1a1a1a] mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 text-sm sm:text-base mt-2 mb-2">
                    {item.desc}
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 text-xs sm:text-sm">
                    {item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    <div className=" bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-gradient-to-r from-[#1E466F] to-[#0D2C4B] rounded-3xl px-12 py-5 shadow-2xl">
        <p className="text-white text-center text-3xl md:text-3xl  italic leading-relaxed mb-8">
          A company grows when its CEO stops managing everything and starts empowering everyone.
        </p>
        <p className="text-[#FFCD9B] text-center text-xl md:text-2xl font-medium">
          —Dr. Dhiraj Jain
        </p>
      </div>
    </div>

      <div class="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-5 mt-5 lg:mt-[40px] px-4 max-w-4xl mx-auto"><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-white font-medium text-base md:text-lg w-full sm:w-auto shadow-2xl animate-bounce border border-transparent transition-all duration-200 hover:bg-white hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] hover:border-[#1E466F]">📘 Get Your Hard Copy Now</button><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-[#fff] border border-[#1E466F] font-medium text-base md:text-lg hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] cursor-pointer transition-colors duration-200 w-full sm:w-auto shadow-xl animate-bounce"><span>📥 Get Your Digital Copy Now</span></button></div>
    </section>

      <section className="w-full py-12">
        <div className="max-w-6xl mx-auto px-4">
          {/* Title Section - Centered above image */}
          <h2 class="xl:text-[45px] lg:text-[45px] text-[28px] sm:text-[32px] font-ibmplex font-bold leading-tight text-center ">What is Inside <span class="text-[#1E466F]">The Lazy CEO</span> Book?</h2>

          {/* Book Image */}


          {/* New Image - Add your new image here */}
          <div className="flex justify-center mt-8 sm:mt-15">
            <img loading = "lazy"
              src={yourNewImage}
  alt="The Lazy CEO book cover by Dr Dhiraj Jain – business growth and entrepreneurship guide"
              className="
      w-[100%]          /* Bigger on very small screens */
      sm:w-[85%]       /* Bigger on small screens */
      md:w-[95%]       /* Bigger on medium screens */
      lg:w-[1000%]       /* Normal size for large screens */
      xl:w-[90%]       /* Slightly smaller for very large screens */
      h-auto
    "
            />
          </div>

          {/* Buttons Section */}
        <div class="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-5 mt-5 lg:mt-[40px] px-4 max-w-4xl mx-auto"><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-white font-medium text-base md:text-lg w-full sm:w-auto shadow-2xl animate-bounce border border-transparent transition-all duration-200 hover:bg-white hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] hover:border-[#1E466F]">📘 Get Your Hard Copy Now</button><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-[#fff] border border-[#1E466F] font-medium text-base md:text-lg hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] cursor-pointer transition-colors duration-200 w-full sm:w-auto shadow-xl animate-bounce"><span>📥 Get Your Digital Copy Now</span></button></div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        id="benefits"
        className="relative py-12 lg:py-20 px-4 sm:px-6 lg:px-12 text-white overflow-hidden h-[1620px] md:h-[1280px] lg:h-[1120px]"
        style={{
          backgroundImage: `url(${image10})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#061936]/80 backdrop-blur-sm pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-ibmplex text-center text-[28px] sm:text-[32px] lg:text-[45px] m font-bold leading-tight px-2">
            <span className="text-white">Why You Should Read </span>
            <span className="text-[#FFCD9B]">The Lazy CEO </span>Book?
          </h2>

          <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-center mt-3 px-2">
            Because real growth begins the moment you stop operating the business
            and start truly leading it.
          </p>

          {/* Benefits List */}
          <div className="space-y-4 lg:space-y-6 px-2 sm:px-4 mt-7 lg:mt-10">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white/10 border border-white/25 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 px-5 sm:px-6 lg:px-8 rounded-lg"
                >
                  <div className="bg-[#FFCD9B] text-black p-2 rounded-full flex justify-center items-center">
                    <Icon className="w-6 h-6 lg:w-7 lg:h-7" />
                  </div>

                  <div>
                    <div className="font-ibmplex text-white text-[18px] lg:text-[20px] font-medium ">
                      {item.title}
                    </div>
                    <div className="text-white/80 text-[14px] lg:text-[16px] lg:w-[1000px] sm:w-[200px]  sm:text-justify">
                      {item.text}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>


          <div className="">
            <CTA_button2 />
          </div>
        </div>
      </section>

      {/* Chapters Section */}
      <section className = 'sm: mt-30 '>
        <div className="relative bg-white py-8 lg:py-12 px-4 sm:px-6 sm lg:px-8 overflow-hidden lg: -mt-89 sm: -mb-15 sm: -mt-2 h-full">
          {/* Purple gradient background - centered */}
          <div className="absolute inset-0 flex items-start justify-center">
            <div className="w-150 rounded-full max-w-5xl h-150 bg-gradient-to-b from-purple-200 via-purple-100 to-transparent opacity-50 blur-2xl"></div>
          </div>
          <div className="max-w-5xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-8 lg:mb-16">
              <h2 className="font-ibmplex text-center text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-tight mb-4 lg:mb-6">
                <span className="text-black">Chapter Highlights of </span>
                <span className="text-[#1E466F]">
                  The Lazy CEO </span>Book
              </h2>
              <p className="text-[14px] lg:text-[18px] w-full max-w-[760px] mx-auto text-center text-black px-4 lg:px-0 lg:ml-38">
                A deep dive into the essential principles, smart delegation strategies, and systems that empower CEOs to build scalable businesses.

              </p>
            </div>

            {/* Chapter Timeline */}
            <div className="relative max-w-4xl mx-auto">
              {/* Chapters */}
              <div className="space-y-0">
                {chapters.map((chapter, index) => (
                  <div key={index} className="relative">
                    {/* Content Layout */}
                    <div
                      className={`flex flex-col lg:flex-row items-center gap-4 lg:gap-6 mb-6 lg:mb-8 ${index % 2 === 0 ? "lg:flex-row-reverse" : "lg:flex-row"
                        }`}
                    >
                      {/* Number Badge */}
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] rounded-full flex items-center justify-center text-white text-[16px] sm:text-[18px] lg:text-[20px] shadow-lg z-10 relative">
                          {chapter.number}
                        </div>
                      </div>

                      {/* Content Card */}
                      <div
                        className={`flex-1 bg-[#FAF8FB] rounded-lg p-4 sm:p-5 lg:p-6 shadow-md border border-[#FAF8FB] text-center lg:text-left ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                          }`}
                      >
                        <h3 className="font-ibmplex text-[16px] sm:text-[18px] lg:text-[20px] font-medium text-gray-900 mb-2">
                          {chapter.title}
                        </h3>
                        <p className="text-[13px] sm:text-[14px] lg:text-[15px] text-[#000000BF] leading-relaxed">
                          {chapter.description}
                        </p>
                      </div>
                    </div>
                    {/* Connecting Line */}
                    {index < chapters.length - 1 && (
                      <div className="hidden lg:block absolute left-1/2 top-full w-1 h-8 bg-[#1E466F] -translate-x-1/2"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4 mt-8 lg:mt-15 justify-center px-4">
              <div class="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-5 mt-5 lg:mt-[40px] px-4 max-w-4xl mx-auto"><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-white font-medium text-base md:text-lg w-full sm:w-auto shadow-2xl animate-bounce border border-transparent transition-all duration-200 hover:bg-white hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] hover:border-[#1E466F]">📘 Get Your Hard Copy Now</button><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-[#fff] border border-[#1E466F] font-medium text-base md:text-lg hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] cursor-pointer transition-colors duration-200 w-full sm:w-auto shadow-xl animate-bounce"><span>📥 Get Your Digital Copy Now</span></button></div>
            </div>
          </div>
        </div>
      </section>

      {/* The Lazy CEO Is NOT Just Another Leadership Book! / extra sections */}
      <section>
    <div className="bg-[#1E466F0D]">
      {/* Hero Section */}
      <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8 mt-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6 lg:gap-8">
            {/* Left Content */}
           <div className="flex-1 flex flex-col w-full md:w-1/2">
                <div className="mb-4 md:mb-6">
                  <h2 className="font-sans text-2xl sm:text-3xl md:text-[28px] lg:text-[35px] font-bold text-black leading-tight text-center md:text-left px-2 md:px-0">
                    The Lazy CEO Is NOT Just Another Leadership Book!
                  </h2>
                  <p className="text-sm md:text-base lg:text-[16px] text-[#000000BF] leading-relaxed mt-4 md:mt-6 lg:mt-8 px-2 md:px-0 lg:px-4.5 lg:-ml-4 text-center md:text-justify">
                    Unlike dry business books filled with clichés and overused leadership jargon, The Lazy CEO transforms complex organisational behaviour into a clear, practical journey toward building a self-running company.
                  </p>
                </div>

                <div className="flex justify-center md:justify-center md:-mt-10 lg:mt-10 ">
                  <img
                    src={video1}
                      alt="The Lazy CEO book concept illustration showing leadership and business automation by Dr Dhiraj Jain"

                    className=" max-w-[600px] object-cover xl:max-w-[1400px] sm:max-w-[300px] w-full  md:max-w-[250px] xl:h-[256px]  lg:w-[400px] h-[230px] rounded-lg "
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>
              </div>

            {/* Right Content - Benefits Box */}
            <div className="flex-1 bg-white rounded-2xl shadow-xl p-6 md:p-6 lg:p-8 w-full md:w-1/2 md:h-[537px] mt-6 md:mt-0">
              <div className="space-y-4 lg:space-y-6">
                <p className="text-base sm:text-lg lg:text-xl font-semibold text-[#1E466F]">
                  📘 This book gives you:
                </p>

                <ul className="space-y-3 text-sm sm:text-base lg:text-lg text-black">
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 flex-shrink-0">•</span>
                    <span>Clear insights into why CEOs get stuck in day-to-day operations and how to break that cycle.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 flex-shrink-0">•</span>
                    <span>A roadmap for building a high-trust, self-driven team that executes independently.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 flex-shrink-0">•</span>
                    <span>Real examples and proven techniques used by top-performing leaders and entrepreneurs.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 flex-shrink-0">•</span>
                    <span>Leadership lessons you can apply immediately to speed up growth and reduce chaos.</span>
                  </li>
                </ul>

                <div className="pt-4 lg:pt-6">
                  <p className="text-[#1E466F] text-center md:text-left text-base sm:text-lg lg:text-xl font-medium leading-relaxed">
                    The Lazy CEO approach proves that clarity, systems, and trust can transform any organisation into a self-sustaining growth engine.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second Section */}
      <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8 mt-0 lg:-mt-20 xl:-mt-15">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row-reverse items-start justify-between gap-6 lg:gap-8">
            {/* Right Content */}
            <div className="flex-1 flex flex-col w-full md:w-1/2">
              <div className="mb-4 md:mb-6">
                <h2 className="font-sans text-2xl sm:text-3xl md:text-[28px] lg:text-[35px] font-bold text-black leading-tight text-center md:text-right px-2 md:px-0 xl: mt-10">
                  We Studied How CEOs Transform Their Companies And The World Took Notice
                </h2>
                <p className="text-sm md:text-base lg:text-[17px] text-[#000000BF] leading-relaxed mt-4 md:mt-6 px-2 md:px-0 text-center md:text-justify md:ml-10 lg:w-[600px]">
                  Gone are the days when great leadership meant doing everything alone. This book shows how modern CEOs elevate their companies by empowering people, building systems, and focusing on what truly drives growth.
                </p>
              </div>

              <div className="flex justify-center md:justify-end mt-4 md:mt-6">
                <img 
                  loading="lazy"
                  src={add2}
  alt="The Lazy CEO book by Dr Dhiraj Jain explaining how CEOs build self-running companies and scale businesses"
                  className="w-full max-w-[350px] sm:max-w-[400px] md:max-w-[350px] lg:max-w-[540px] h-auto rounded-lg shadow-xl object-cover"
                />
              </div>
            </div>

            {/* Left Content - Success Box */}
            <div className="flex-1 bg-white rounded-2xl shadow-xl p-6 md:p-6 lg:p-8 w-full md:w-1/2 md:h-[560px] xl:h-[610px] mt-6 md:mt-0">
              <div className="space-y-4 lg:space-y-6">
                <p className="text-base sm:text-lg lg:text-xl font-semibold text-[#1E466F] md:mt-5 md:mb-10">
                  Our Insights Reveal How Great Leaders Build High-Trust Teams:
                </p>

                <ul className="list-disc ml-5 space-y-3 text-sm sm:text-base lg:text-lg text-black">
                  <li className="leading-relaxed">
                    Designed leadership practices that empower teams to own their work.
                  </li>
                  <li className="leading-relaxed">
                    Built cultures where clarity replaced confusion and accountability replaced micromanagement.
                  </li>
                  <li className="leading-relaxed">
                    Turned delegation into a strategic tool that unlocks innovation and speed.
                  </li>
                </ul>

                <div className="pt-4 lg:pt-6">
                  <p className="text-[#1E466F] text-center text-base sm:text-lg lg:text-xl font-medium leading-relaxed">
                    A leadership model that inspires organisations world wide where vision meets structure and freedom meets performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Third Section */}
      <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8 mt-8 md:mt-12 lg:mt-0">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6 lg:gap-8">
            {/* Left Content */}
            <div className="flex-1 flex flex-col w-full md:w-1/2">
              <div className="mb-4 md:mb-6">
                <h2 className="font-sans text-2xl sm:text-3xl md:text-[28px] lg:text-[35px] xl:text-[40px] font-bold text-black leading-tight text-center md:text-left px-2 md:px-0">
                  Our Approach to Leadership Changes How You See Your Work
                </h2>
                <p className="w-full text-sm md:text-base lg:text-[16px] text-[#000000BF] leading-relaxed mt-4 md:mt-6 px-2 md:px-0 text-center md:text-justify w-full">
                  By following Dr. Dhiraj Jain's proven frameworks, CEOs and leaders are transforming their businesses into system-driven organisations. They are creating companies that work for them instead of draining their time, energy, and creativity.
                </p>
              </div>

              <div className="flex justify-center md:justify-start mt-4 md:mt-6">
                <img 
                  loading="lazy"
                  src={add3}
  alt="The Lazy CEO book by Dr Dhiraj Jain showing leadership frameworks for building system-driven companies"
                  className="w-full max-w-[350px] sm:max-w-[400px] md:max-w-[380px] md:h-[290px] lg:max-w-[570px] rounded-lg shadow-xl "
                />
              </div>
            </div>

            {/* Right Content - Benefits Box */}
            <div className="flex-1 bg-white rounded-2xl shadow-xl p-6 md:p-6 lg:p-8 lg:ml-25 w-full md:w-[400px] md:h-[620px] mt-6 md:mt-0">
              <div className="space-y-4 lg:space-y-6">
                <p className="text-base sm:text-lg lg:text-xl font-semibold text-[#1E466F] pl-3">
                  You'll discover how to:
                </p>

                <ul className="list-disc ml-5 pl-5 space-y-3 text-sm sm:text-base lg:text-lg text-black">
                  <li className="leading-relaxed">
                    Identify and delegate tasks that hold back your time and growth.
                  </li>
                  <li className="leading-relaxed">
                    Build operational systems that allow your business to run without constant supervision.
                  </li>
                  <li className="leading-relaxed">
                    Develop leaders at every level who take initiative and make decisions confidently.
                  </li>
                  <li className="leading-relaxed">
                    Reduce bottlenecks, improve team performance, and achieve more with less effort.
                  </li>
                </ul>

                <div className="pt-4 lg:pt-6">
                  <p className="text-[#1E466F] text-center text-base sm:text-lg lg:text-xl font-medium leading-relaxed md:w-full">
                    This is the freedom that comes from understanding your team, your systems, and your role as a true CEO.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
</section>

      <section
        id="benefits"
        className="relative py-12 lg:py-20 px-4 sm:px-6 lg:px-12 h-auto lg:h-[500px] "
        style={{
          backgroundImage: `url(${section})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto justify-center relative z-10">
          <p className="font-ibmplex text-center text-[#FFCD9B] text-[20px] sm:text-[22px] lg:text-[24px] font-bold leading-tight mb-4 lg:mb-5">
            Lead the Future of Your Business Today
          </p>
          <p className="text-[16px] sm:text-[18px] lg:text-[23px] w-full max-w-[1110px] h-auto lg:h-[112px] mx-auto text-center text-white pt-5 px-4">
            Leadership is more than managing tasks; it's the force that shapes teams,
            culture, and long-term success. Discover how visionary CEOs rise above
            daily operations, empower their people, and build companies that grow
            without them. Learn the principles that help leaders unlock freedom,
            clarity, and sustainable growth not by working harder, but by working smarter.
          </p>
        </div>
       <div class="
          flex flex-wrap justify-center md:justify-center 
          gap-7 mt-10 md:mt-25 w-full px-2 sm:px-4 
          lg:mr-10 lg:pl-1 lg:pr-0"><button  onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center gap-2 cursor-pointer rounded-lg bg-[#FFCD9B] hover:text-[#FFCD9B] hover:border-[#FFCD9B] hover:bg-[#1E466F] px-6 py-3 
      text-[#1E466F] font-medium text-[16px] sm:text-[18px] hover:bg-[#1E466F] 
      transition-colors duration-200 shadow-xl animate-bounce w-full sm:w-auto">📘 Get Your Hard Copy Now</button><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center gap-2 rounded-lg bg-[#FFCD9B] hover:text-[#FFCD9B]  hover:bg-[#1E466F] px-6 py-3
      text-[#1E466F] border border-[#1E466F] font-medium text-[16px] 
      sm:text-[18px] hover:bg-[#0D2C4B] hover:text-[#FFCD9B] cursor-pointer 
      transition-colors duration-200 shadow-xl animate-bounce w-full sm:w-auto">📥 Get Your Digital Copy Now</button></div>
        <img loading = "lazy"
          src={imagetext}
          alt="Available in India and UAE | Physical & Digital Formats"
          className="mx-auto mt-6 lg:mt-8 lg:px-45 md: px-10 sm:px-30 w-full max-w-[833px] h-auto"
        />

      </section>

      {/* FAQ Section */}
      <section id='faqs'>
        <div
          id="faqs"
          className="bg-[#fff] py-12 lg:py-16 px-4 sm:px-6 text-black"
        >
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <h2 className="text-[#000] font-ibmplex text-center text-[28px] sm:text-[36px] lg:text-[40px] font-bold mb-8 lg:mb-12 leading-tight">
              Frequently Asked
              <span className="bg-gradient-to-r from-[#1E466F] to-[#0D2C4B] bg-clip-text text-transparent font-inter font-bold">
                {" "}
                Questions
              </span>
            </h2>

            {/* FAQ Items */}
            <div className="space-y-3 lg:space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-[8px] border border-[#1E466F] overflow-hidden transition-all duration-200 hover:shadow-md"
                >
                  {/* Question Button */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-sm sm:text-base lg:text-lg font-medium text-black pr-4">
                      {faq.question}
                    </span>
                    <span className="text-[#1E466F] flex-shrink-0 cursor-pointer">
                      {openIndex === index ? (
                        <X size={20} className="sm:w-6 sm:h-6" />
                      ) : (
                        <Plus size={20} className="sm:w-6 sm:h-6 lg:w-12" />
                      )}
                    </span>
                  </button>

                  {/* Answer */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                      }`}
                  >
                    <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2">
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <center className="lg:mb-10 px-4">
            <div class="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-5 mt-5 lg:mt-[40px] px-4 max-w-4xl mx-auto"><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=hardcopy&reference=${ref}`)
          } class="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-white font-medium text-base md:text-lg w-full sm:w-auto shadow-2xl animate-bounce border border-transparent transition-all duration-200 hover:bg-white hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] hover:border-[#1E466F]">📘 Get Your Hard Copy Now</button><button onClick={() =>
            (window.location.href = `/books/tlceo/checkout?type=ebook&reference=${ref}`)
          } class="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-6 py-3 text-[#fff] border border-[#1E466F] font-medium text-base md:text-lg hover:from-white hover:to-[#FFCD9B] hover:text-[#1E466F] cursor-pointer transition-colors duration-200 w-full sm:w-auto shadow-xl animate-bounce"><span>📥 Get Your Digital Copy Now</span></button></div>
          </center>
        </div>
      </section>

      {/* Footer */}
      {/* Footer */}
      <section>
        <footer className="bg-gradient-to-br -mt-8 from-[#1E466F] to-[#0D2C4B] text-white pb-12 lg:pb-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-1 py-8 lg:py-12">

    {/* Main Footer Content */}
    <div className="grid grid-cols-1 mt-8 md:mt-10 lg:-mt-15 lg:grid-cols-4 gap-6 lg:gap-12">
      {/* About the Book */}
      <div className=" lg:text-left md:ml-2 ">
        <div className="mb-6 lg:mb-3 text-center lg:text-left">
          <img loading = "lazy"
            src={logo}
            alt="1XL Infra Logo"
            className="h-10 lg:h-12   w-auto mx-auto lg:mx-0 mt-6 md:mt-8 lg:mt-25 sm: ml-0 "
          />
        </div>

        <p className="text-gray-200 text-[16px] lg:text-[16px] leading-relaxed text-justify lg:text-justify w-full lg:w-[374px]">
          A practical leadership guide that teaches you how to build a business
          that runs without you through smarter systems, empowered teams, and
          strategic clarity.
        </p>
      </div>

      {/* Quick Links */}
      <div className="sm:text-left lg:text-left mt-8 md:mt-10 sm:   md: w-[250px] lg:mt-25 lg:ml-35 xl:ml-30">
        <h3 className="text-[18px] lg:text-[20px] ml-1 font-bold mb-1 lg:ml-1 lg:mb-4 text-[#FFCD9B]">
          Quick Links
        </h3>
        <ul className="space-y-1 lg:space-y-0">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.src}
                className="text-white text-[14px] lg:text-[16px] transition-all inline-block px-2 py-1 rounded-md hover:bg-white/10"
              >
                {link.link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Legal */}
      <div className="sm:text-left lg:text-left lg:ml-15 mt-2 md:mt-10 lg:mt-25 ml-1 ">
        <h3 className="text-[18px] lg:text-[20px] font-bold mb-3 lg:mb-4 lg:ml-1 ml-1 md:ml-2 text-[#FFCD9B]">
          Legal
        </h3>
        <ul className="space-y-0 lg:space-y-0">
          {[
            { name: "Privacy Policy", path: "/books/tlceo/privacy-policy" },
                  { name: "Terms & Conditions", path: "/books/tlceo/terms" },
                  { name: "Return Policy", path: "/books/tlceo/return-policy" },
                  { name: "Shipping Policy", path: "/books/tlceo/shipping-policy" },
                  { name: "Payment Policy", path: "/books/tlceo/payment-policy" },
                  { name: "Cookie Policy", path: "/books/tlceo/cookie-policy" },
          ].map((item, idx) => (
            <li key={idx}>
              <a
                href={item.path}
                className="text-gray-200 hover:text-white text-[14px] lg:text-[16px] transition-all inline-block px-2 py-1 rounded-md hover:bg-white/10"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Connect With Us */}
      <div className="text-left lg:text-left lg:mt-25 ml-2">
        {/* Reserved Social Icons Row */}
        <div className="text-left lg:text-left">
          <h3 className="text-[18px] lg:text-[20px] font-bold mb-3 lg:mb-4 text-[#FFCD9B]">
            {" "}
            Connect With Us{" "}
          </h3>
          {/* Email */}
          <a
  href="mailto:support@1XL.com"
  onClick={(e) => {
    if (window.innerWidth > 768) {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=support@1XL.com",
        "_blank"
      );
      e.preventDefault();
    }
  }}
  className="flex items-center gap-2 text-gray-200 hover:text-white hover:bg-white/10 text-sm mb-6 group cursor-pointer"
>
                  <svg
                    className="w-5 h-5 xl:mt-1.5 flex-shrink-0"
                    fill="none" npm
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="break-all text-[18px]">
                    support@1XL.com
                  </span>
                </a>
          <div className="text-left flex flex-wrap justify-left lg:justify-start gap-2 pb-2">
            {/* Social media icons */}
            <a
              href="https://www.instagram.com/DhirajJain1xl/"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                {" "}
                Instagram{" "}
              </span>
              <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            {/* Other social icons remain the same with responsive sizing */}
            <a
              href="https://www.linkedin.com/company/DhirajJain1xl/"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                {" "}
                LinkedIn{" "}
              </span>
              <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/DhirajJain1xl/"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                {" "}
                Facebook{" "}
              </span>
              <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@DhirajJain1xl"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                {" "}
                YouTube{" "}
              </span>
              <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://x.com/DhirajJain1xl"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="X"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                {" "}
                X{" "}
              </span>
              <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.threads.com/@DhirajJain1xl"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="Threads"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                {" "}
                Threads{" "}
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16">
                <path
                  fill="#fff"
                  d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                />
              </svg>
            </a>
            <a
              href="https://www.pinterest.com/DhirajJain1xl/"
              className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="Pinterest"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                {" "}
                Pinterest{" "}
              </span>
              <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

    </div>

    {/* Divider */}
    <div className="border-t border-white/20 my-6 lg:my-8"></div>

    {/* Copyright */}
    <p className="text-center text-gray-300 text-xs lg:text-sm -mb-10 lg:pb-15 sm: pb-35">
      © 2026
      <a
        href="https://DrDhirajJain.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-600 cursor-pointer"
      >
        {" "}
        Dr. Dhiraj Jain.{" "}
      </a>
      All Rights Reserved.
    </p>
  </div>
</footer>

      </section>


    </>
  );
}
