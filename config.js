/**
 * PERSONAL TRAINING STUDIO — Central Configuration
 * ───────────────────────────────────────────────────
 * Edit this file to customize content, images, theme, and coaching plans.
 *
 * HOW TO USE:
 * 1. Find the section you want to edit (use the headings below).
 * 2. Change the text, images, or links.
 * 3. Save this file and refresh your browser.
 *
 * When updating seo.canonicalUrl, also update robots.txt and sitemap.xml.
 */
const SITE_CONFIG = {

  // ====================================
  // SITE SETTINGS
  // ====================================
  site: {
    name: "Align Coaching",
    location: "Downtown Studio · Austin, TX",
    tagline: "Personal training built around you — not a one-size-fits-all program.",
    logo: {
      type: "text", // "text" or "image"
      text: "Align",
      image: "", // Image URL — only used when type is "image"
      imageAlt: "Align Coaching Logo",
    },
  },

  // ====================================
  // NAVIGATION SETTINGS
  // ====================================
  navbar: {
    cta: {
      label: "Book a Session",
      href: "#consultation",
    },
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Approach", href: "#approach" },
      { label: "Results", href: "#results" },
      { label: "Plans", href: "#plans" },
      { label: "Reviews", href: "#testimonials" },
      { label: "Gallery", href: "#gallery" },
      { label: "FAQ", href: "#faq" },
    ],
  },

  // ====================================
  // SEO SETTINGS
  // ====================================
  seo: {
    title: "Align Coaching | Personal Training Studio",
    description:
      "One-on-one personal training with custom workout plans, nutrition guidance, and online coaching support. Build strength, confidence, and lasting results.",
    keywords:
      "personal trainer, personal training studio, fitness coaching, custom workout plans, nutrition guidance, online training, strength training",
    canonicalUrl: "https://example.com/",
    ogImage: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&h=630&fit=crop",
    twitterHandle: "@aligncoaching",
    locale: "en_US",
    sitemapUrl: "https://example.com/sitemap.xml",
    robots: {
      allowAll: true,
      disallow: [],
    },
  },

  // ====================================
  // THEME SETTINGS
  // ====================================
  theme: {
    mode: "light", // "dark" or "light"
    colors: {
      background: "#ffffff",
      backgroundSecondary: "#f5f5f5",
      backgroundElevated: "#ffffff",
      surface: "#ffffff",
      surfaceHover: "#f0f0f0",
      border: "rgba(26, 26, 26, 0.08)",
      borderStrong: "rgba(26, 26, 26, 0.14)",
      textPrimary: "#1a1a1a",
      textSecondary: "rgba(26, 26, 26, 0.68)",
      textMuted: "rgba(26, 26, 26, 0.45)",
      accent: "#16a34a",
      accentLight: "#22c55e",
      accentDark: "#15803d",
      accentGlow: "rgba(22, 163, 74, 0.2)",
      success: "#16a34a",
      overlay: "rgba(255, 255, 255, 0.88)",
      heroOverlay: "linear-gradient(135deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.26) 50%, rgba(255,255,255,0.38) 100%)",
    },
    fonts: {
      display: "'Plus Jakarta Sans', system-ui, sans-serif",
      body: "'Plus Jakarta Sans', system-ui, sans-serif",
      googleFontsUrl:
        "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,500&display=swap",
    },
    borderRadius: {
      sm: "8px",
      md: "12px",
      lg: "18px",
      xl: "24px",
      full: "9999px",
    },
    animation: {
      duration: "0.7s",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
  },

  // ====================================
  // HERO SECTION
  // ====================================
  hero: {
    eyebrow: "Personal Training Studio",
    title: "Coaching That Fits",
    titleAccent: "Your Life",
    subtitle:
      "Work one-on-one with a dedicated coach who builds your plan around your goals, schedule, and starting point in the studio or online.",
    features: [
      "Personalized Coaching",
      "Custom Workout Plans",
      "Nutrition Guidance",
      "Online Training Support",
    ],
    buttons: [
      { label: "View Coaching Plans", href: "#plans", style: "primary" },
      { label: "Book Free Consultation", href: "#consultation", style: "secondary" },
    ],
    images: {
      desktop: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781019168/c1150206-39fc-4afb-8cba-c4369943efdd_vucsyc.png",
        alt: "Personal trainer coaching a client through a strength exercise",
      },
      mobile: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781019229/94e08d0a-244a-4d33-b00b-b69b4caa8d6a_tkv2bf.png",
        alt: "Client training with dumbbells in a bright fitness studio",
      },
    },
    scrollIndicator: true,
  },

  // ====================================
  // RESULTS SECTION
  // ====================================
  results: {
    eyebrow: "Real Progress",
    title: "Results & Transformations",
    items: [
      { value: "8", label: "Years Coaching", suffix: "+" },
      { value: "350", label: "Clients Trained", suffix: "+" },
      { value: "92", label: "Client Retention", suffix: "%" },
      { value: "1200", label: "Sessions Completed", suffix: "+" },
    ],
  },

  // ====================================
  // ABOUT COACH SECTION
  // ====================================
  about: {
    eyebrow: "About Your Coach",
    title: "Training Built on Trust and Consistency",
    paragraphs: [
      "I'm a certified personal trainer focused on helping everyday people move better, feel stronger, and stay consistent. Every session starts with listening — your history, your goals, and what fits your life right now.",
      "Whether you're returning to fitness, training for a specific goal, or building a sustainable routine, you'll get clear guidance, honest feedback, and a plan that evolves as you do.",
    ],
    highlights: [
      "NASM-certified personal trainer",
      "Strength, mobility, and fat-loss programming",
      "In-studio and online coaching available",
    ],
    image: {
      url: "https://images.unsplash.com/photo-1648542036561-e1d66a5ae2b1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Personal trainer in a modern fitness studio",
    },
    cta: {
      label: "Explore Services",
      href: "#services",
    },
  },

  // ====================================
  // TRAINING SERVICES SECTION
  // ====================================
  services: {
    eyebrow: "Training Services",
    title: "Programs Designed Around You",
    subtitle:
      "Choose the level of support that fits your goals — every option includes personalized attention and a plan built for your body.",
    items: [
      {
        icon: "◆",
        title: "1-on-1 Personal Training",
        description:
          "Private sessions focused on form, progression, and accountability. Ideal for beginners and anyone who wants hands-on coaching.",
        image: {
          url: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&h=400&fit=crop",
          alt: "One-on-one personal training session",
        },
      },
      {
        icon: "◇",
        title: "Custom Workout Plans",
        description:
          "Structured training programs tailored to your equipment, schedule, and goals — updated as you progress.",
        image: {
          url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
          alt: "Custom workout plan on a training board",
        },
      },
      {
        icon: "○",
        title: "Nutrition Guidance",
        description:
          "Practical, sustainable nutrition coaching to support your training — no extreme diets, just habits that work long term.",
        image: {
          url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop",
          alt: "Balanced healthy meal for active lifestyle",
        },
      },
      {
        icon: "□",
        title: "Online Coaching",
        description:
          "Remote training with video check-ins, form feedback, and ongoing support — train from home with expert guidance.",
        image: {
          url: "https://images.unsplash.com/photo-1713428856048-d52b6474b5f7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          alt: "Online fitness coaching via video call",
        },
      },
    ],
  },

  // ====================================
  // FITNESS APPROACH SECTION
  // ====================================
  fitnessApproach: {
    eyebrow: "Training Philosophy",
    title: "A Steady, Sustainable Approach",
    subtitle: "No gimmicks. No burnout. Just smart training that meets you where you are.",
    reasons: [
      {
        number: "01",
        title: "Assess Before You Train",
        description:
          "We start with movement screening and goal setting so your program addresses what your body actually needs.",
      },
      {
        number: "02",
        title: "Progress at Your Pace",
        description:
          "Load and intensity increase gradually. You build confidence and strength without rushing into exercises you're not ready for.",
      },
      {
        number: "03",
        title: "Train for Real Life",
        description:
          "Sessions focus on functional strength, mobility, and energy — not just numbers on a screen.",
      },
      {
        number: "04",
        title: "Support Between Sessions",
        description:
          "Check-ins, plan adjustments, and messaging keep you on track when life gets busy.",
      },
    ],
    image: {
      url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&h=700&fit=crop",
      alt: "Client performing a functional training exercise with coach support",
    },
  },

  // ====================================
  // COACHING PLANS
  // ====================================
  coachingPlans: {
    eyebrow: "Coaching Plans",
    title: "Personal Coaching, Built for You",
    subtitle:
      "Choose the level of support that fits your goals. Every plan is one-on-one coaching — not a gym membership.",
    note: "All plans are billed monthly. Upgrade or pause anytime.",
    plans: [
      {
        name: "Starter Coaching",
        price: "₹2,999",
        duration: "/month",
        features: [
          "Personalized Workout Plan",
          "Progress Tracking",
          "Monthly Assessment",
          "WhatsApp Support",
        ],
        badge: "",
        featured: false,
        buttonText: "Get Started",
        buttonHref: "#consultation",
      },
      {
        name: "Premium Coaching",
        price: "₹5,999",
        duration: "/month",
        features: [
          "Personalized Workout Plan",
          "Nutrition Guidance",
          "Weekly Check-ins",
          "Progress Tracking",
          "Priority Support",
        ],
        badge: "Most Popular",
        featured: true,
        buttonText: "Choose Premium",
        buttonHref: "#consultation",
      },
      {
        name: "Elite Coaching",
        price: "₹9,999",
        duration: "/month",
        features: [
          "Custom Training Program",
          "Nutrition Coaching",
          "Weekly Video Consultations",
          "Progress Tracking",
          "Priority Support",
          "Personal Coach Access",
        ],
        badge: "",
        featured: false,
        buttonText: "Go Elite",
        buttonHref: "#consultation",
      },
    ],
  },

  // ====================================
  // GALLERY SECTION
  // ====================================
  gallery: {
    eyebrow: "Studio & Training",
    title: "Inside the Studio",
    subtitle: "A look at training sessions, movement work, and the space where progress happens.",
    initialVisibleCount: 6,
    initialVisibleCountDesktop: 5,
    viewMoreLabel: "View More",
    viewLessLabel: "View Less",
    items: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
        alt: "Strength training with kettlebells",
        caption: "Strength Training",
      },
      {
        url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=1000&fit=crop",
        alt: "Client training with dumbbells",
        caption: "Personal Sessions",
      },
      {
        url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=600&fit=crop",
        alt: "Mobility and stretching work",
        caption: "Mobility Work",
      },
      {
        url: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEZ1bmN0aW9uYWwlMjBmaXRuZXNzJTIwdHJhaW5pbmd8ZW58MHx8MHx8fDA%3D",
        alt: "Functional fitness training",
        caption: "Functional Fitness",
      },
      {
        url: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop",
        alt: "One-on-one coaching session",
        caption: "Coached Sessions",
      },
      {
        url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=1200&fit=crop",
        alt: "Gym floor training environment",
        caption: "Studio Floor",
      },
      {
        url: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Outdoor training session",
        caption: "Outdoor Training",
      },
      {
        url: "https://images.unsplash.com/photo-1758599879074-2795a1fa744d?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Online coaching setup",
        caption: "Online Coaching",
      },
      {
        url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=1000&fit=crop",
        alt: "Trainer guiding client through exercise",
        caption: "Form Coaching",
      },
      {
        url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
        alt: "Client stretching after a training session",
        caption: "Recovery & Stretching",
      },
      {
        url: "https://images.unsplash.com/photo-1518609571773-39b7d303a87b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        alt: "Client using resistance bands",
        caption: "Resistance Training",
      },
      {
        url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
        alt: "Modern personal training studio interior",
        caption: "Training Space",
      },
    ],
  },

  // ====================================
  // TESTIMONIALS SECTION
  // ====================================
  testimonials: {
    eyebrow: "Client Stories",
    title: "What Clients Are Saying",
    items: [
      {
        quote:
          "I came in feeling intimidated and left feeling capable. The workouts are challenging but never overwhelming, and I finally understand what I'm doing and why.",
        author: "Rachel Kim",
        role: "Client · 6 months",
        avatar: {
          url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
          alt: "Rachel Kim",
        },
        rating: 5,
      },
      {
        quote:
          "The online coaching kept me consistent through a busy work season. Having a plan I could follow at home — with real feedback — made all the difference.",
        author: "Marcus Webb",
        role: "Online Client · 1 year",
        avatar: {
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
          alt: "Marcus Webb",
        },
        rating: 5,
      },
      {
        quote:
          "I've tried gym memberships before, but this is the first time I've stuck with training. The nutrition guidance was simple and practical — no crash diets.",
        author: "Sofia Martinez",
        role: "Client · 9 months",
        avatar: {
          url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
          alt: "Sofia Martinez",
        },
        rating: 5,
      },
    ],
  },

  // ====================================
  // FAQ SECTION
  // ====================================
  faq: {
    eyebrow: "Questions",
    title: "Frequently Asked Questions",
    subtitle: "Common questions about training, scheduling, and getting started.",
    items: [
      {
        question: "Do I need prior gym experience?",
        answer:
          "Not at all. Many clients start as complete beginners. Sessions are scaled to your level, and you'll learn proper form from day one.",
      },
      {
        question: "How often should I train?",
        answer:
          "Most clients train 2–3 times per week in the studio, with optional homework sessions. We'll find a frequency that fits your schedule and recovery needs.",
      },
      {
        question: "What's included in online coaching?",
        answer:
          "You'll receive a custom workout plan, weekly check-ins, form feedback via video, and messaging support. It's full coaching — just remote.",
      },
      {
        question: "Do you help with nutrition?",
        answer:
          "Yes. Nutrition guidance is included as part of your coaching. We focus on sustainable habits — meal structure, portions, and consistency — not restrictive diets.",
      },
      {
        question: "How do I book my first session?",
        answer:
          "Book a free consultation via WhatsApp or phone. We'll discuss your goals and recommend the coaching plan that's right for you.",
      },
    ],
  },

  // ====================================
  // CONSULTATION CTA SECTION
  // ====================================
  consultation: {
    eyebrow: "Get Started",
    title: "Book a Free Consultation",
    subtitle:
      "Ready to start your fitness journey? Schedule a no-pressure coaching call and we'll find the right plan together.",
    cta: {
      primary: {
        label: "Schedule Your Coaching Call",
        href: "whatsapp",
      },
      secondary: {
        label: "View Coaching Plans",
        href: "#plans",
      },
    },
    info: {
      address: "214 West 6th Street, Suite 120, Austin, TX 78701",
      phone: "+1 (512) 555-0142",
      email: "hello@aligncoaching.com",
      hours: "Mon – Fri: 6:00 AM – 8:00 PM · Sat: 8:00 AM – 2:00 PM",
    },
    whatsapp: {
      enabled: true,
      phone: "15125550142",
      defaultMessage: "Hi! I'd like to book a free consultation with Align Coaching.",
      label: "Chat on WhatsApp",
      subtitle: "Quick replies · Free consult available",
      buttonText: "Message on WhatsApp",
    },
    map: {
      type: "embed",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.847489876543!2d-97.7431!3d30.2672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAustin%2C%20TX!5e0!3m2!1sen!2sus!4v1717948800000!5m2!1sen!2sus",
      title: "Align Coaching Studio, Austin TX",
      openInMapsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=214+West+6th+Street+Austin+TX+78701",
      directionsLabel: "Get Directions",
    },
  },

  // ====================================
  // SOCIAL LINKS
  // ====================================
  social: [
    { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
    { platform: "facebook", url: "https://facebook.com", label: "Facebook" },
    { platform: "twitter", url: "https://twitter.com", label: "Twitter" },
    { platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
  ],

  // ====================================
  // FOOTER SECTION
  // ====================================
  footer: {
    description:
      "Personal training focused on your goals, your pace, and lasting results — in the studio or online.",
    copyright: "© 2026 Align Coaching. All rights reserved.",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },

};
