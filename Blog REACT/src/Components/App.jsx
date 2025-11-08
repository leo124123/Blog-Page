import { StrictMode, useState } from 'react';
import Header from './Header.jsx';
import Content from './Content.jsx';
import '../App.css';
import '../Content.css';
import '../ScrollFloat.css';
import '../Card.css';
import Card from "./Card";
import Titelle from './Titelle.jsx'
import '../Title.css';
import TopicsSection from "./TopicsSection.jsx";
import Profin from "./SubscribeSection.jsx";
import SubscribeSection from './SubscribeSection.jsx';
import Footer from './Footer.jsx'

// 🔹 Aquí metes TODOS los posts (ejemplo: 36 posts = 2 páginas de 18).
const posts = [
 { 
    image: "./img/imgi_34_three-ways-designers-can-be-strategic-1.png",
    title: "Strategic thinking",
    category: "Three ways designers can be independently strategic at work",
    excerpt: "The most effective designers shape their work strategically. By generating ideas, building strong partnerships, and owning a problem space, you can amplify your impact—without waiting for permission...",
    author: "Jess Eddy",
    date: "Feb 25, 2025",
    readTime: "8 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_4_30-storytelling-techniques-for-presentations.png",
    title: "Professional growth",
    category: "30 storytelling techniques you can use in your presentations (with examples)",
    excerpt: "Captivating presentations rely on powerful storytelling. This article presents 30 techniques—from crafting relatable protagonists to building suspense—with examples illustrating each one. Use these strategies to connect with any audience and make your message memorable.",
    author: "Jess Eddy",
    date: "Nov 20, 2024",
    readTime: "18 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_36_good-designers-are-fast-on-their-feet-2.png",
    title: "Mindset",
    category: "Designers who do excellent work are “fast on their feet”",
    excerpt: "Designers who do excellent work are fast on their feet, embracing flexibility and adaptability as core traits. These skills help us navigate shifting priorities, collaborate effectively, and grow in our careers. Learn how to cultivate them and stay nimble as a designer.",
    author: "Jess Eddy",
    date: "Oct 26, 2024",
    readTime: "4 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_37_content-confidence-and-context-1.png",
    title: "Career development",
    category: "Content, confidence, and context: how optics shape your career growth—a self-reflection guide",
    excerpt: "In many companies, success isn’t just about doing good work but how you’re perceived. Using Shreyas Doshi’s framework of content, confidence, and context, this self-reflection exercise helps you assess how you’re seen and where you can grow to advance in your career.",
    author: "Jess Eddy",
    date: "Oct 18, 2024",
    readTime: "4 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_38_design-documentation-in-figma.png",
    title: "Figma",
    category: "A practical guide to design documentation with real examples in Figma",
    excerpt: "This guide explores how to effectively document design decisions and provide context in Figma, creating transparency and improving collaboration throughout your design process. Discover how to establish a single source of truth, minimize miscommunication, and improve team alignment and efficiency.",
    author: "Jess Eddy",
    date: "Oct 2, 2024",
    readTime: "11 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_39_larry-tesler-1.png",
    title: "Principles and heuristics",
    category: "Tesler’s law in design: Why managing complexity matters more than ever",
    excerpt: "Tesler’s law reminds us that complexity doesn’t vanish—it just shifts. Learn how to design intuitive, user-friendly products by managing complexity instead of offloading it to users.",
    author: "Jess Eddy",
    date: "Sep 15, 2024",
    readTime: "6 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_21_ux-designer-on-the-outside-looking-in.png",
    title: "Strategic thinking",
    category: "Why UX design still feels sidelined in many organizations",
    excerpt: "A truly design-led organization integrates design as a strategic function. This means embedding design into the very fabric of decision-making, rather than treating it as an add-on. However, many organizations struggle to implement this approach. Here’s why.",
    author: "Jess Eddy",
    date: "May 20, 2025",
    readTime: "12 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_10_leo-natsume-design-resume.png",
    title: "AI",
    category: "15 GPT prompts to tailor your resume and land more interviews",
    excerpt: "Learn why tailoring your UX or product design resume is critical for getting noticed—and how GPT can help you align your resume with any job description faster. Includes 15 practical prompts.",
    author: "Jess Eddy",
    date: "May 13, 2025",
    readTime: "6 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_20_unfinished-creative-work-keeping-you-up-at-night.png",
    title: "Creativity",
    category: "Why unfinished creative work might be keeping you up at night",
    excerpt: "Struggling to fall asleep? The problem might not be what you’re doing before bed—it could be what you’re not doing during the day. Research shows that unfinished creative work lingers in the mind, making it harder to wind down. Here’s why—and how to fix it.",
    author: "Jess Eddy",
    date: "Mar 4, 2025",
    readTime: "7 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_42_unforgettable-product-design.png",
    title: "Branding",
    category: "If everything can be copied, what makes a product unforgettable?",
    excerpt: "A strong point of view goes beyond branding. It’s a perspective that shapes how a product communicates, the feelings it evokes, the language it uses, and the patterns it employs. We explore Discord, Oura, Todoist, and Figma to see how POV makes products unforgettable.",
    author: "Jess Eddy",
    date: "Sep 10, 2025",
    readTime: "9 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_44_ux-designer-throwing-away-the-rulebook.png",
    title: "3 signs it’s time to trust your gut and break the rules in your creative career",
    category: "3 signs it’s time to trust your gut and break the rules in your creative career",
    excerpt: "As you grow in your craft, the rules that once gave you confidence can start to feel limiting. That’s when your instincts step in, helping you question old habits, trust your judgment, and create work that feels original and alive.",
    author: "Jess Eddy",
    date: "Sep 3, 2025",
    readTime: "5 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_45_bring-your-team-closer-to-research.png",
    title: "UX research",
    category: "Ways to bring your team closer to UX research",
    excerpt: "Practical ways to help your team connect with research, from quick synthesis activities to immersive techniques like gallery walks and research walls. Make insights something people can see, feel, and build on together.",
    author: "Jess Eddy",
    date: "Aug 27, 2025",
    readTime: "10 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_46_design-quality-in-an-ai-world.png",
    title: "Design process",
    category: "Protecting design quality in an AI-accelerated environment",
    excerpt: "AI-assisted coding moves at lightning speed, but good design still takes time. Here’s how teams can adapt their processes so design and engineering stay in sync without sacrificing quality or burning out.",
    author: "Jess Eddy",
    date: "Aug 20, 2025",
    readTime: "8 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_47_glassmorphism.png",
    title: "UI design",
    category: "Glassmorphism in 2025: How Apple’s Liquid Glass is reshaping interface design",
    excerpt: "Glassmorphism is everywhere in 2025, but Apple’s Liquid Glass takes it further with real-time lensing, motion, and accessibility built in. Here’s how this evolution is redefining depth, usability, and style across modern interfaces.",
    author: "Jess Eddy",
    date: "Aug 13, 2025",
    readTime: "11 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_48_what-productivity-really-means.png",
    title: "Productivity",
    category: "What productivity really means, and how to make it work for you",
    excerpt: "Productivity isn’t about doing more, but rather about doing what matters in a way that supports your energy, focus, and well-being. This guide explores why modern work makes it so hard, and how to create a system that actually works for you.",
    author: "Jess Eddy",
    date: "Aug 6, 2025",
    readTime: "13 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_49_3D-image-creation-with-GPT.png",
    title: "AI",
    category: "A curated collection of GPT image prompts and styles",
    excerpt: "Explore a gallery of 3D image styles created with GPT-4o, each paired with ready-to-use prompts or JSON. Built from a personal collection of examples, this simple app is designed to help you experiment, remix, or spark new ideas.",
    author: "Jess Eddy",
    date: "Aug 2, 2025",
    readTime: "4 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_17_how-to-structure-and-present-a-ux-case-study-that-stands-out.png",
    title: "Guide",
    category: "How to write and present UX case studies that get you noticed",
    excerpt: "Strong UX case studies tell a story, highlight key decisions, and demonstrate your UX design process. Learn how to structure and present UX case studies that showcase your UX design skills, stand out in interviews, and turn case study examples into job offers.",
    author: "Jess Eddy",
    date: "Mar 25, 2025",
    readTime: "24 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_51_prototypes-prds-work-better-togehter.png",
    title: "Collaboration",
    category: "Prototypes and product requirements work better together",
    excerpt: "Prototypes show, while Product Requirement Documents (PRDs) tell. When used in tandem, these tools enhance understanding, expedite decision-making, and create clarity. This article explores the importance of both and provides guidance on how to ensure they remain aligned.",
    author: "Jess Eddy",
    date: "Jul 16, 2025",
    readTime: "5 min read",
    locked: false,
    starred: true
  },
  { 
    image: "./img/imgi_11_how-to-make-an-ats-friendly-resume-2.png",
    title: "Professional growth",
    category: "How to design an ATS-friendly resume that gets noticed by recruiters",
    excerpt: "When applying for jobs, many designers create two resumes: one for application tracking systems (ATS) and one that is designed. The extra effort is not necessary. This guide explains how to create a single resume that is both visually appealing and passes ATS standards.",
    author: "Jess Eddy",
    date: "May 6, 2025",
    readTime: "9 min read",
    locked: false,
    starred: true
  }
  // 🔽 Aquí van los demás posts hasta que completes los 18, 36, 54, etc.
];

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 18; // 🔹 Límite de 18 posts por página

  // Calcular los posts visibles
  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCards = posts.slice(indexOfFirstCard, indexOfLastCard);

  const totalPages = Math.ceil(posts.length / cardsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
   <StrictMode>
     <Header />
      <Content />
    <div className="app-wrapper">
      <Titelle className="Title"/>

      <div className="card-container">
        {currentCards.map((post, idx) => (
          <Card key={idx} post={post} />
        ))}
      </div>

      {/* 🔹 Paginador */}
     <div className="pagination">
  <button 
    className="pagination-btn"
    onClick={() => goToPage(currentPage - 1)} 
    disabled={currentPage === 1}
  >
    ← Prev
  </button>

  {[...Array(totalPages)].map((_, index) => (
    <button
      key={index}
      className={`pagination-btn${currentPage === index + 1 ? " active" : ""}`}
      onClick={() => goToPage(index + 1)}
    >
      {index + 1}
    </button>
  ))}

  <button 
    className="pagination-btn"
    onClick={() => goToPage(currentPage + 1)} 
    disabled={currentPage === totalPages}
  >
    Next →
  </button>
</div>

     <TopicsSection />  {/* 👉 Aquí aparece la nueva sección */}
      <SubscribeSection />
      <Footer/> 
    </div>
  </StrictMode>
  );
}


export default App;