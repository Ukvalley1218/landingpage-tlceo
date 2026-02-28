// import React from 'react'
// // import award1 from '../assets/heroimages1.png'
// import award1 from '../assets/Icon Of UAE 1.png'
// import award2 from '../assets/heroimages2.png'
// import award3 from '../assets/heroimages3.png'
// import bookimage from '../assets/coverpage.png'
// import testimonialsImg from '../assets/Group 1929.png'
// import {
//     BookOpen,
//     Briefcase,
//     Check,
//     CheckCircle2,
//     Download,
//     FileText,
//     Globe,
//     Minus,
//     Plus,
//     Target,
//     Play,
//     X,
//     TrendingUp,
// } from "lucide-react";
// const BeyondTheBOok = () => {
//     const CTA_button = () => {
//         return (
//             <div className="flex flex-wrap justify-center gap-4 mt-8 lg:mt-[50px] px-4">
//                 {/* Hardcopy Button */}
//                 <button
//                     onClick={() =>
//                         (window.location.href = "/books/fpme/checkout?type=hardcopy")
//                     }
//                     className="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#1E466F] to-[#0D2C4B] px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px] hover:bg-[#0D2C4B] transition-colors duration-200 w-full sm:w-auto box 
//           box-shadow shadow-2xl"

//                 >
//                     📘 Get Your Hard Copy Now
//                 </button>

//                 {/* eBook Button */}
//                 <button
//                     onClick={() =>
//                         (window.location.href = "/books/fpme/checkout?type=ebook")
//                     }
//                     className="flex items-center justify-center gap-2 rounded-lg bg-white text-gradient-to-b from-[#1E466F] to-[#0D2C4B]  px-4 sm:px-6 py-3 text-[#1E466F] border border-[#1E466F] font-medium text-[16px] sm:text-[18px] hover:bg-[#0D2C4B] hover:text-white cursor-pointer transition-colors duration-200 w-full sm:w-auto
//           box-shadow shadow-xl"
//                 >
//                     <Play size={14} style={{ marginLeft: '-8%' }} />
//                     <span>Get Your Digital Copy Now</span>
//                 </button>
//             </div>
//         );
//     };
//     const learnings = [
//         {
//             title: "The Core Principles of Lazy Leadership:",
//             body: "Learn how to lead with clarity, not chaos, and focus only on high-impact decisions.",
//         },
//         {
//             title: "The Power of Smart Delegation:",
//             body: "Discover how to transfer responsibility without losing control — and free up your time.",
//         },
//         {
//             title: "Building a Self-Managing Team: ",
//             body: "Understand how to create a culture where employees take ownership and lead proactively.",
//         },
//         {
//             title: "Installing Systems That Run Without You:",
//             body: "Learn how to design processes, SOPs, and structures that keep the business moving smoothly even in your absence.",
//         },
//         {
//             title: "How to Eliminate CEO Bottlenecks:",
//             body: "Master techniques to speed up decision-making, reduce dependencies, and empower your leadership team.",
//         },
//         {
//             title: "The Mindset Shift From Manager to Visionary:",
//             body: "Learn how to step back from daily operations and step into long-term strategy and innovation.",
//         },
//         {
//             title: "Creating Sustainable, Stress-Free Growth:",
//             body: "Understand how to scale your company using smarter systems instead of endless hustle.",
//         },
//         {
//             title: "Practical Frameworks for Effective Leadership:",
//             body: "Get real, actionable tools to improve accountability, communication, and team performance."
//         }

//     ];
//     const whoisfor = [
//         {
//             icon: (
//                 <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
// <g clip-path="url(#clip0_4957_1704)">
// <path d="M0.865844 44.1641C0.896578 42.0372 1.44526 39.9526 2.46115 38.103C3.53298 36.1785 5.07441 34.5786 6.93135 33.4633C8.78828 32.3481 10.8956 31.7565 13.0427 31.7478C17.3733 31.7712 21.465 34.2592 23.5855 38.1672C24.5896 40.0219 25.1256 42.1086 25.1439 44.2344M31.9473 2.89789L31.9559 0.0940337M41.1899 6.36926L43.413 4.76549M22.6772 6.31303L20.4606 4.69577M13.0575 25.7878C13.8767 25.81 14.692 25.6625 15.4553 25.3542C16.2187 25.0458 16.9148 24.5827 17.5028 23.9921C18.0907 23.4015 18.5586 22.6954 18.879 21.9151C19.1993 21.1349 19.3657 20.2963 19.3682 19.4487C19.3708 18.6011 19.2096 17.7615 18.894 16.9794C18.5783 16.1972 18.1147 15.4882 17.5304 14.8941C16.9461 14.2999 16.2528 13.8326 15.4913 13.5196C14.7298 13.2066 13.9155 13.0542 13.0961 13.0714C11.4904 13.105 9.96092 13.7872 8.83487 14.9719C7.70883 16.1567 7.07557 17.7501 7.07053 19.4114C7.06548 21.0726 7.68904 22.6698 8.80787 23.8614C9.92669 25.053 11.452 25.7445 13.0575 25.7878ZM38.6299 15.4843C38.6271 14.5589 38.4477 13.6433 38.1018 12.7899C37.7559 11.9365 37.2504 11.1622 36.6144 10.5115C35.9784 9.86083 35.2243 9.3465 34.3956 8.99808C33.5668 8.64965 32.6796 8.474 31.7849 8.48121C30.8906 8.50718 30.0099 8.71563 29.1936 9.09459C28.3772 9.47355 27.6413 10.0156 27.0279 10.6895C26.4146 11.3634 25.936 12.156 25.6196 13.0217C25.3032 13.8874 25.1553 14.8092 25.1842 15.7341C25.2463 16.971 25.6211 18.1693 26.2711 19.2093C26.9212 20.2494 27.8237 21.0947 28.8886 21.6609L28.8782 25.0802C28.8836 25.2813 28.9643 25.4724 29.1032 25.6132C29.2422 25.7539 29.4286 25.8334 29.6231 25.8348L34.1223 25.8484C34.3174 25.8491 34.5051 25.7712 34.6456 25.6312C34.7861 25.4912 34.8684 25.3001 34.875 25.0984L34.8856 21.6176C35.9871 21.04 36.917 20.165 37.5768 19.0852C38.2366 18.0054 38.5983 16.7612 38.6299 15.4843Z" stroke="#1E466F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
// </g>
// <defs>
// <clipPath id="clip0_4957_1704">
// <rect width="44" height="44" fill="white"/>
// </clipPath>
// </defs>
// </svg>


//             ),

//             title: "Overworked Entrepreneurs",
//             desc: "Break free from daily firefighting and reclaim time for strategy.",
//             points: [
//                 "Reduce operational overload",
//                 "Build dependable teams",
//                 "Scale without burnout",
//             ],
//         },
//         {
//             icon: <Globe className="w-6 h-6 text-[#5B3EA8]" />,
//             title: "Startup Founders",
//             desc: "Move from doing everything yourself to leading with clarity.",
//             points: [
//                 "Delegate effectively",
//                 "Install systems early",
//                 "Accelerate growth",
//             ],
//         },
//         {
//             icon: <Target className="w-6 h-6 text-[#5B3EA8]" />,
//             title: "Small & Medium Business Owners",
//             desc: "Transform a people-dependent business into a process-driven one.",
//             points: [
//                 'Create SOPs',
//                 'Improve accountability',
//                 'Increase efficiency',
//             ],
//         },
//         {
//             icon: <Briefcase className="w-6 h-6 text-[#5B3EA8]" />,
//             title: "CEOs & Leadership Teams",
//             desc: "Strengthen leadership depth and remove bottlenecks.",
//             points: [
//                 "Build a second line of leaders",
//                 "Make faster decisions",
//                 "Improve organisational culture",
//             ],
//         },
//         {
//             icon: <FileText className="w-6 h-6 text-[#5B3EA8]" />,
//             title: "Managers Transitioning to Leadership",
//             desc: "Learn to think, operate, and act like a true CEO.",
//             points: [   
//                 "Shift to strategic thinking",
//                 'Lead with confidence',
//                 'Empower teams to take ownership',
                
//             ],
// },
// {
//             icon: <TrendingUp className="w-6 h-6 text-[#5B3EA8]" />,
//             title: "Anyone Seeking Stress-Free, Sustainable Growth",
//             desc: "Achieve more by working smarter, not harder.",
//             points: [
//                 "Increase productivity",
//                 'Boost team performance',
//                 "Create long-term scalability",
//             ],
//         },
//     ];

// return (
//     <div>
//         <section className="bg-gradient-to-b from-[#5B3EA8] to-[#3A2770] py-10 px-4 sm:px-6 lg:px-16 xl:px-60">
//             <center className="text-[28px] sm:text-[32px] lg:text-[40px] text-[rgb(255,205,155)] font-bold">
//                 Beyond the Book: A Legacy of Impact
//             </center>
//             <div className='w-[1259px] h-[215px]'>
//                 <center className="text-[16px] sm:text-[18px] lg:text-[18px] text-white mt-5 leading-relaxed text-left">
//                     Dr. Mamata Dhiraj Jain has been recognised for her academic excellence
//                     and pioneering innovations in real estate. She earned her{" "}
//                     <span className="text-[#FFCD9B] font-bold">PhD in 2025 </span>
//                     for groundbreaking research on FDI and Dubai’s Property Market
//                     Evolution, establishing her as a thought leader in the industry.
//                     <span className="text-[#FFCD9B] font-bold"> Through 1XL Infra,</span>
//                     she holds{" "}
//                     <span className="text-[#FFCD9B] font-bold">six patents</span>
//                     for sustainable urban space innovations, aimed at transforming real estate
//                     with eco-friendly solutions that empower communities. Beyond business,
//                     her vision extends to the{" "}
//                     <span className="text-[#FFCD9B] font-bold">Jainam Jivika Foundation (JJF),</span>
//                     where she champions education, women empowerment, and social upliftment.
//                 </center>

//                 <center className="text-[16px] sm:text-[18px] lg:text-[20px] text-white font-bold mt-5">
//                     Follow her journey and insights on @MamataJain1XL
//                 </center>
//             </div>
//             <center className="flex flex-wrap justify-center gap-3 lg:gap-5 mt-8">
//                 {/* Social media icons */}
//                 <a
//                     href="https://www.instagram.com/mamatajain1xl/"
//                     className="relative group w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
//                     aria-label="Instagram"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                 >
//                     <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
//                         Instagram
//                     </span>
//                     <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
//                         <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
//                     </svg>
//                 </a>

//                 {/* Other social icons */}
//                 <a
//                     href="https://www.linkedin.com/company/mamatajain1xl/"
//                     className="relative group w-8 h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
//                     aria-label="LinkedIn"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                 >
//                     <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
//                         LinkedIn
//                     </span>
//                     <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
//                         <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
//                     </svg>
//                 </a>

//                 <a
//                     href="https://www.facebook.com/MamataJain1XL/"
//                     className="relative group w-8 h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
//                     aria-label="Facebook"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                 >
//                     <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
//                         Facebook
//                     </span>
//                     <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
//                         <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
//                     </svg>
//                 </a>

//                 <a
//                     href="https://www.youtube.com/@MamataJain1XL"
//                     className="relative group w-8 h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
//                     aria-label="YouTube"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                 >
//                     <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
//                         YouTube
//                     </span>
//                     <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
//                         <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
//                     </svg>
//                 </a>

//                 <a
//                     href="https://x.com/mamatajain1xl"
//                     className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
//                     aria-label="X"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                 >
//                     <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
//                         X
//                     </span>
//                     <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
//                         <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
//                     </svg>
//                 </a>

//                 <a
//                     href="https://www.threads.com/@mamatajain1xl"
//                     className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
//                     aria-label="Threads"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                 >
//                     <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
//                         Threads
//                     </span>
//                     <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="30"
//                         height="30"
//                         viewBox="0 0 16 16"
//                     >
//                         <path
//                             fill="#fff"
//                             d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
//                         />
//                     </svg>
//                 </a>

//                 <a
//                     href="https://www.pinterest.com/mamatajain1xl/"
//                     className="relative group w-8 h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
//                     aria-label="Pinterest"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                 >
//                     <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
//                         Pinterest
//                     </span>
//                     <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
//                         <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
//                     </svg>
//                 </a>
//             </center>
//         </section>
//         <section className="py-10 bg-white px-4 sm:px-6 lg:px-8 mt-15">
//             <div className="max-w-375px h-265px mx-35">

//                 {/* 3 Award Cards */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">

//                     {/* Card 1 */}
//                     <div>
//                         <div className="w-full max-w-sm bg-white rounded-2xl shadow-md overflow-hidden">
//                             <img loading = "lazy"
//                                 src={award1} // replace with your image
//                                 alt="Award 1"
//                                 className="w-full h-full object-cover"
//                             />

//                         </div>
//                         <div class="bg-white shadow-md rounded-xl px-26 py-2 w-fit mx-auto">
//                             <p class="text-[16px] font-semibold text-[#12355A]">Award Name</p>
//                         </div>
//                     </div>

//                     {/* Card 2 — ✔️ Award Name field added */}
//                     <div>
//                         <div className="w-full max-w-sm bg-white rounded-2xl shadow-md overflow-hidden">
//                             <img loading = "lazy"
//                                 src={award2} // replace with your image
//                                 alt="Award 2"
//                                 className="w-full h-full object-cover"
//                             />

//                         </div>
//                         <div class="bg-white shadow-md rounded-xl px-26 py-2 w-fit mx-auto">
//                             <p class="text-[16px] font-semibold text-[#12355A]">Award Name</p>
//                         </div>
//                     </div>



//                     {/* Card 3 */}
//                     <div>
//                         <div className="w-full max-w-sm bg-white rounded-2xl shadow-md overflow-hidden">
//                             <img loading = "lazy"
//                                 src={award3} // replace with your image
//                                 alt="Award 3"
//                                 className="w-full h-full object-cover"
//                             />

//                         </div>
//                         <div class="bg-white shadow-md rounded-xl px-26 py-2 w-fit mx-auto">
//                             <p class="text-[16px] font-semibold text-[#12355A]">Award Name</p>
//                         </div>
//                     </div>

//                 </div>

//                 {/* Buttons Row */}
//                 <div className="button mt-30">
//                     <CTA_button />
//                 </div>
//             </div>


//         </section>

//         <section className="w-full py-20 ">
//             <div className="max-w-6xl mx-auto text-center px-6">

//                 {/* Heading */}
//                 <h2 className="text-4xl font-bold text-gray-900 mb-2">
//                     What People Are Saying About
//                 </h2>

//                 <h3 className="text-4xl md:text-4xl font-bold text-[#1E466F]
//  mt-1">
//                     The Lazy CEO Book
//                 </h3>

//                 {/* Sub-heading */}
//                 <p className="text-[#0D0D0D] mt-4 max-w-[677px] h-[56px] text-[18px] mx-auto mb-2">
//                     Hear from readers who are redefining how family offices invest,
//                     grow, and preserve wealth.
//                 </p>

//                 {/* Testimonials Image */}
//                 <div className="mt-12 flex justify-center">
//                     <img loading = "lazy"
//                         src={testimonialsImg}
//                         alt="Testimonials for The Lazy CEO Book"
//                         className="w-[1223px] h-[466px] left-[105px] top-[307px] max-w-5xl rounded-xl"
//                     />
//                 </div>
//             </div>
//             <div className="button mt-20">
//                 <CTA_button />
//             </div>
//         </section>
//         <section className="bg-[#f5f7fa] py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
//             <center>
//                 <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-[#000] leading-snug">
//                     What You Will Learn In
//                     <br />
//                     <span className="text-[#1E466F]">
//                         FDI And Property Market Evolution Book
//                     </span>
//                 </h2>
//             </center>

//             <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 mt-8 lg:mt-2">
//                 {/* Left scrollable content */}
//                 <div
//                     className="flex-1 h-[350px] lg:h-[400px] overflow-y-auto w-full"
//                     style={{
//                         scrollbarWidth: "none",
//                     }}
//                 >
//                     <div className="flex flex-col gap-4 lg:gap-5">
//                         {learnings.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100"
//                             >
//                                 <div className="mt-1 bg-gradient-to-r from-[#1E466F] to-[#0D2C4B]  p-1 rounded-2xl flex-shrink-0">
//                                     <Check className="text-[#fff] w-4 h-4" />
//                                 </div>
//                                 <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
//                                     <span className="font-bold">{item.title}</span> {item.body}
//                                 </p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Right Book Image */}
//                 <div className="flex-1 flex justify-center lg:justify-end">
//                     <img loading = "lazy"
//                         src={bookimage}
//                         alt="FDI & Property Market Evolution Book"
//                         className="w-[420] sm:w-[420] md:w-[420] lg:w-[420] h-[662px] top-[50px] left-[861.2px] drop-shadow-xl mr-2"
//                     />
//                 </div>
//             </div>
//             <div className="button mt-15">
//                 <CTA_button />
//             </div>
//         </section>

//         {/* Who Is For Section */}
//         <section className="bg-[#f9f8fc] py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
//             <div className="max-w-6xl mx-auto text-center">
//                 <h2
//                     className="font-tinos font-bold text-[40px] leading-[60px] tracking-normal text-center"
//                 >
//                     Who Is{" "}
//                     <span className="text-[#1E466F]">
//                         FDI And Property Market Evolution
//                     </span>{" "}
//                 </h2>
//                 <h2 className="font-tinos font-bold text-[40px] leading-[60px] tracking-normal text-center">
//                     <span className="text-[#1E466F]">Book</span> For?
//                 </h2>

//                 {/* Grid */}
//                 <div className="mt-8 lg:mt-12 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
//                     {whoisfor.slice(0, 6).map((item, idx) => (
//                         <div
//                             key={idx}
//                             className="bg-white border-l-4 border-[#3A2770] border-opacity-20 rounded-xl p-4 sm:p-6 text-left shadow-sm hover:shadow-md transition-all duration-300"
//                         >
//                             <div className="flex items-start gap-3 mb-3 sm:mb-4">
//                                 <div className="p-2 bg-[#f2edff] rounded-lg">{item.icon}</div>
//                                 <div className="flex flex-col">
//                                     <h3 className="font-semibold text-base sm:text-lg text-[#1a1a1a]">{item.title}</h3>
//                                     <p className="text-gray-700 mb-0 text-sm sm:text-base">
//                                         {item.desc}
//                                     </p>
//                                     <ul className="list-disc list-inside text-gray-700 space-y-1 text-xs sm:text-sm mt-1">
//                                         {item.points.map((point, i) => (
//                                             <li key={i}>{point}</li>
//                                         ))}
//                                     </ul>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Last Card */}
               

//             </div>
//         </section>

//     </div>


// )
// }

// export default BeyondTheBOok
