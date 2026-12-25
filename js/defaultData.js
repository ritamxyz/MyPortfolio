export const defaultPortfolioData = {
  meta: {
    siteUrl: "https://ritamxyz.in",
    siteTitle: "Ritam Das — Web Developer & CSE Student",
    siteDescription: "Portfolio of Ritam Das (ritamxyz) — learning full stack web development, C, and Java DSA.",
    author: "Ritam Das"
  },
  brand: {
    logoFirst: "ritam",
    logoAccent: "xyz",
    hireButtonText: "Contact me",
    hireButtonHref: "#contact",
    footerCopyright: "© {year} Ritam Das (ritamxyz). All rights reserved.",
    footerNote: "Built with Tailwind CSS, Alpine.js & Firebase"
  },
  visibility: {
    services: false,
    work: true,
    about: true,
    certificates: true,
    reviews: false,
    blog: false,
    contact: true
  },
  navLinks: [
    { id: "services", label: "Services", href: "#services", enabled: false },
    { id: "work", label: "Projects", href: "#work", enabled: true },
    { id: "certificates", label: "Certificates", href: "#certificates", enabled: true },
    { id: "about", label: "About", href: "#about", enabled: true },
    { id: "reviews", label: "Reviews", href: "#reviews", enabled: false },
    { id: "blog", label: "Blog", href: "#blog", enabled: false },
    { id: "contact", label: "Contact", href: "#contact", enabled: true }
  ],
  hero: {
    eyebrow: "B.Tech CSE Student · Learning Full Stack",
    greetingPrefix: "Hi, I'm",
    highlightName: "Ritam",
    subtitle: "Aspiring full stack web developer building clean, responsive interfaces with HTML, CSS, JavaScript, and React while practicing C and Java DSA.",
    primaryCtaText: "View my work",
    primaryCtaHref: "#work",
    secondaryCtaText: "Get in touch",
    secondaryCtaHref: "#contact",
    badgeText: "Open to learn & collaborate",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    imageAlt: "Ritam Das portrait",
    stats: [
      { value: "4+", label: "Web projects" },
      { value: "100%", label: "Curiosity" },
      { value: "1st yr", label: "B.Tech CSE" }
    ]
  },
  services: {
    eyebrow: "What I do",
    heading: "Services",
    items: [
      {
        id: "srv1",
        title: "UI/UX Design",
        description: "Clean, accessible layouts designed with attention to spacing, contrast, and responsive structure.",
        darkCard: false
      },
      {
        id: "srv2",
        title: "Frontend Dev",
        description: "Responsive websites built with HTML, CSS, Tailwind, JavaScript, and Alpine.js or React.",
        darkCard: true
      },
      {
        id: "srv3",
        title: "Landing Pages",
        description: "Fast, focused single-page sites for personal brands, college events, and student projects.",
        darkCard: false
      }
    ]
  },
  work: {
    eyebrow: "Portfolio",
    heading: "Selected work",
    viewAllText: "All projects →",
    viewAllHref: "projects.html",
    items: [
      {
        id: "proj1",
        featured: true,
        title: "CampusConnect SurTech",
        category: "webapp",
        categoryLabel: "Web App",
        tags: ["Web App", "Firebase", "JavaScript"],
        year: "2026",
        description: "A 1st-semester academic and student networking portal with Firestore sync, batch roster import, and role-based access.",
        imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=900&q=80",
        imageAlt: "CampusConnect SurTech preview",
        url: "case-study.html",
        liveUrl: "https://campusconnect-surtech.netlify.app",
        repoUrl: "https://github.com/ritamxyz"
      },
      {
        id: "proj2",
        featured: false,
        title: "CloudCode Studio",
        category: "webapp",
        categoryLabel: "Web App",
        tags: ["Web App", "IDE", "UI"],
        year: "2026",
        description: "A browser-based cross-device code workspace featuring a file explorer drive layout, editor view, and dark/light mode.",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        imageAlt: "CloudCode Studio preview",
        url: "case-study.html",
        liveUrl: "",
        repoUrl: "https://github.com/ritamxyz"
      },
      {
        id: "proj3",
        featured: false,
        title: "Aurora Cafe Site",
        category: "landing",
        categoryLabel: "Landing page",
        tags: ["Landing page", "HTML", "CSS"],
        year: "2026",
        description: "A clean frontend layout built while sharpening responsive CSS grids, typography, and smooth hover transitions.",
        imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
        imageAlt: "Aurora Cafe Site preview",
        url: "case-study.html",
        liveUrl: "",
        repoUrl: "https://github.com/ritamxyz"
      }
    ]
  },
  certificates: {
    eyebrow: "Credentials",
    heading: "Certificates & Achievements",
    subtitle: "Courses, campus roles, and coding milestones — click any card to preview the image or PDF.",
    items: [
      {
        id: "cert1",
        title: "Campus Ambassador — Sanrakshan",
        issuer: "IIM Lucknow",
        date: "Dec 2026",
        category: "leadership",
        skills: ["Communication", "Community", "Marketing"],
        fileType: "image",
        fileUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
        previewUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
        verifyUrl: "",
        description: "Awarded for promoting student participation in IIM Lucknow's Sanrakshan event."
      }
    ]
  },
  about: {
    eyebrow: "About me",
    headingLine1: "A bit about",
    headingLine2: "who I am",
    paragraph1: "I'm Ritam Das, a 1st-year B.Tech Computer Science and Engineering student at SurTech based in New Town, Kolkata. I enjoy turning ideas into clean, usable web experiences.",
    paragraph2: "Right now I'm focused on mastering full stack web development, practicing C and Data Structures in Java, and shipping small projects that sharpen my fundamentals.",
    skillsLabel: "Stack & tools",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80",
    imageAlt: "Ritam Das working portrait",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Tailwind CSS",
      "React.js",
      "Firebase",
      "C",
      "Java DSA",
      "Git & GitHub"
    ]
  },
  reviews: {
    eyebrow: "Social proof",
    heading: "What people say",
    items: [
      {
        id: "rev1",
        quote: "Clean code, quick turnaround, and easy to collaborate with on campus tech projects.",
        name: "Sample Collaborator",
        role: "Student Lead",
        avatarUrl: "https://i.pravatar.cc/80?img=11",
        darkCard: false
      }
    ]
  },
  blog: {
    eyebrow: "Writing",
    heading: "From the blog",
    viewAllText: "All articles →",
    viewAllHref: "blog.html",
    items: [
      {
        id: "post1",
        category: "Dev",
        date: "Dec 2026",
        title: "Starting my full stack web development journey",
        excerpt: "Notes on HTML, CSS, JavaScript, and building real projects while learning in public.",
        imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80",
        url: "blog-article.html"
      }
    ]
  },
  contact: {
    eyebrow: "Get in touch",
    headingLine1: "Let's work",
    headingLine2: "together",
    description: "Have a project idea, collaboration, or just want to say hi? Reach out via email or connect on GitHub and LinkedIn.",
    email: "ritam.xyz.org@gmail.com",
    linkedinLabel: "linkedin.com/in/ritamxyz",
    linkedinUrl: "https://linkedin.com/in/ritamxyz",
    githubLabel: "github.com/ritamxyz",
    githubUrl: "https://github.com/ritamxyz",
    formSubmitText: "Send message →",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    subjectLabel: "Subject",
    subjectPlaceholder: "Project or collaboration",
    messageLabel: "Message",
    messagePlaceholder: "Tell me about what you have in mind..."
  }
};