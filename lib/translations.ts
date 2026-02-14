export type Language = 'fr' | 'en';

export const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services',
      packages: 'Offres',
      about: 'À propos',
      contact: 'Contact',
    },
    home: {
      hero: {
        headline: "L'idée d'abord. La performance ensuite.",
        subtext: "Agence de croissance créative & media buying basée à Dubaï. Nous transformons vos idées en résultats mesurables.",
        cta: "Demander un Appel Stratégique",
      },
      philosophy: {
        title: "Notre Philosophie",
        subtitle: "Une approche différente de la croissance",
        step1: {
          title: "L'Idée",
          description: "Tout commence par une idée créative puissante qui capte l'attention."
        },
        step2: {
          title: "Le Contenu",
          description: "Nous produisons du contenu premium qui raconte votre histoire."
        },
        step3: {
          title: "Les Ads",
          description: "Media buying stratégique pour maximiser votre portée."
        },
        step4: {
          title: "Les Résultats",
          description: "Croissance mesurable et retour sur investissement optimisé."
        }
      },
      services: {
        title: "Nos Services",
        subtitle: "5 piliers pour votre croissance",
        service1: {
          title: "Création d'Idées Originales",
          description: "Concepts créatifs uniques qui se démarquent dans votre marché."
        },
        service2: {
          title: "Production de Contenu",
          description: "Contenu premium photo & vidéo qui engage votre audience."
        },
        service3: {
          title: "Media Buying",
          description: "Gestion stratégique de vos campagnes publicitaires multi-plateformes."
        },
        service4: {
          title: "Optimisation Performance",
          description: "Analyse data-driven et amélioration continue de vos résultats."
        },
        service5: {
          title: "Stratégie de Croissance",
          description: "Plan à long terme pour développer votre marque et vos ventes."
        },
        cta: "Voir tous les services"
      },
      why: {
        title: "Pourquoi GR Agency",
        subtitle: "Ce qui nous rend différents",
        reason1: {
          title: "Approche Idée-First",
          description: "Nous commençons toujours par l'idée créative, pas par les outils."
        },
        reason2: {
          title: "Croissance Mesurable",
          description: "Chaque euro investi est tracé et optimisé pour le ROI maximum."
        },
        reason3: {
          title: "Data-Driven",
          description: "Nos décisions sont basées sur les données, pas sur l'intuition."
        },
        reason4: {
          title: "Stratégie Long Terme",
          description: "Nous construisons des fondations solides pour votre succès durable."
        }
      },
      stats: {
        title: "Résultats en Chiffres",
        projects: "Projets Réalisés",
        budget: "Budget Ads Géré",
        growth: "Croissance Moyenne Client"
      },
      testimonials: {
        title: "Ce que disent nos clients",
        subtitle: "Témoignages authentiques",
        testimonial1: {
          text: "GR Agency a transformé notre approche marketing. Leur vision créative combinée à leur expertise en media buying a multiplié nos résultats par 4 en 6 mois.",
          author: "Sarah Martinez",
          position: "CEO, LuxeMode"
        },
        testimonial2: {
          text: "Enfin une agence qui comprend que l'idée vient avant tout. Leur approche stratégique nous a permis de nous démarquer dans un marché saturé.",
          author: "Ahmed Al-Rashid",
          position: "Founder, TechVista"
        },
        testimonial3: {
          text: "Professionnalisme, créativité et résultats. GR Agency a dépassé toutes nos attentes. Notre ROI publicitaire a augmenté de 380%.",
          author: "Claire Dubois",
          position: "Marketing Director, Wellness Pro"
        }
      },
      cta: {
        title: "Prêt à passer au niveau supérieur ?",
        subtitle: "Discutons de votre projet et de vos objectifs de croissance",
        button: "Demander un Appel Stratégique"
      }
    },
    services: {
      hero: {
        title: "Nos Services",
        subtitle: "5 piliers pour votre croissance digitale"
      },
      idea: {
        title: "Création d'Idées Originales",
        description: "L'idée est au cœur de tout. Avant de produire, avant de promouvoir, nous créons des concepts uniques qui captent l'attention et restent gravés dans les mémoires.",
        features: [
          "Workshops créatifs stratégiques",
          "Positionnement de marque différenciant",
          "Concepts de campagnes innovants",
          "Storytelling impactant"
        ]
      },
      content: {
        title: "Production de Contenu",
        description: "Du contenu premium qui raconte votre histoire. Photo, vidéo, graphisme - chaque élément est pensé pour engager votre audience et refléter l'excellence de votre marque.",
        features: [
          "Production photo & vidéo premium",
          "Direction artistique sur-mesure",
          "Contenu optimisé pour chaque plateforme",
          "Post-production professionnelle"
        ]
      },
      media: {
        title: "Media Buying",
        description: "Gestion stratégique et optimisée de vos investissements publicitaires. Nous maximisons votre portée et votre ROI sur Meta, Google, TikTok, LinkedIn et plus.",
        features: [
          "Stratégie multi-plateformes",
          "Ciblage précis basé sur la data",
          "Optimisation continue des campagnes",
          "Budget allocation intelligente"
        ]
      },
      optimization: {
        title: "Optimisation Performance",
        description: "L'analyse data-driven au service de votre croissance. Nous testons, mesurons et optimisons chaque aspect de vos campagnes pour améliorer constamment vos résultats.",
        features: [
          "A/B testing systématique",
          "Analyse approfondie des métriques",
          "Optimisation du funnel de conversion",
          "Reporting détaillé et actionable"
        ]
      },
      strategy: {
        title: "Stratégie de Croissance",
        description: "Un plan à long terme pour développer durablement votre marque et vos ventes. Nous vous accompagnons dans toutes les étapes de votre croissance.",
        features: [
          "Audit complet de votre présence digitale",
          "Roadmap de croissance personnalisée",
          "Conseil stratégique continu",
          "Accompagnement long terme"
        ]
      },
      cta: {
        title: "Intéressé par nos services ?",
        button: "Discutons de votre projet"
      }
    },
    packages: {
      hero: {
        title: "Nos Offres",
        subtitle: "Des solutions adaptées à chaque étape de votre croissance"
      },
      essential: {
        name: "ESSENTIAL",
        tagline: "Pour démarrer votre croissance",
        features: [
          "1 concept créatif par mois",
          "Production de contenu basique",
          "Gestion 1 plateforme publicitaire",
          "Reporting mensuel",
          "Support par email"
        ]
      },
      growth: {
        name: "GROWTH",
        tagline: "Pour accélérer vos résultats",
        badge: "Populaire",
        features: [
          "3 concepts créatifs par mois",
          "Production de contenu premium",
          "Gestion multi-plateformes (Meta + Google)",
          "A/B testing & optimisation",
          "Reporting hebdomadaire",
          "Appels stratégiques mensuels",
          "Support prioritaire"
        ]
      },
      dominant: {
        name: "DOMINANT",
        tagline: "Pour dominer votre marché",
        badge: "Premium",
        features: [
          "Concepts créatifs illimités",
          "Production de contenu premium illimitée",
          "Gestion complète multi-plateformes",
          "Stratégie de croissance personnalisée",
          "Optimisation continue & testing avancé",
          "Reporting en temps réel",
          "Appels stratégiques hebdomadaires",
          "Account manager dédié",
          "Support 24/7"
        ]
      },
      cta: "Demander un Appel Stratégique",
      note: "Tarifs personnalisés selon vos besoins et objectifs"
    },
    about: {
      hero: {
        title: "À Propos de GR Agency",
        subtitle: "Agence de croissance créative basée à Dubaï - DIFC"
      },
      who: {
        title: "Qui sommes-nous",
        content: "GR Agency est une agence de croissance créative et media buying basée au cœur de Dubaï, dans le prestigieux Dubai International Financial Centre (DIFC). Nous aidons les marques ambitieuses à se développer grâce à une approche unique qui place l'idée créative au centre de toute stratégie de performance."
      },
      philosophy: {
        title: "Notre Philosophie",
        content: "Nous croyons fermement que la créativité est le moteur de la performance. Trop d'agences se concentrent uniquement sur les chiffres et oublient que derrière chaque clic, il y a un être humain à captiver. Notre approche « Idée d'abord, Performance ensuite » nous permet de créer des campagnes qui résonnent vraiment avec votre audience tout en délivrant des résultats mesurables."
      },
      why_dubai: {
        title: "Pourquoi Dubaï",
        content: "Basés au DIFC, le hub financier et d'innovation du Moyen-Orient, nous sommes au cœur d'un écosystème dynamique et international. Dubaï nous permet de combiner l'excellence opérationnelle, une vision internationale et l'accès aux marchés en forte croissance de la région MENA et au-delà."
      },
      method: {
        title: "Notre Méthode",
        subtitle: "6 étapes pour votre croissance",
        step1: {
          title: "Découverte",
          description: "Nous analysons en profondeur votre marché, votre audience et vos objectifs."
        },
        step2: {
          title: "Stratégie",
          description: "Nous développons une stratégie créative et média sur-mesure."
        },
        step3: {
          title: "Création",
          description: "Nos équipes créatives donnent vie à des concepts percutants."
        },
        step4: {
          title: "Production",
          description: "Nous produisons du contenu premium adapté à chaque plateforme."
        },
        step5: {
          title: "Activation",
          description: "Lancement et gestion optimisée de vos campagnes publicitaires."
        },
        step6: {
          title: "Optimisation",
          description: "Analyse continue et amélioration de vos performances."
        }
      }
    },
    contact: {
      hero: {
        title: "Contactez-nous",
        subtitle: "Discutons de votre projet et de vos objectifs de croissance"
      },
      form: {
        name: "Nom complet",
        email: "Email",
        company: "Entreprise",
        budget: "Budget mensuel estimé",
        budgetOptions: {
          small: "< 5,000€",
          medium: "5,000€ - 15,000€",
          large: "15,000€ - 50,000€",
          xlarge: "> 50,000€"
        },
        message: "Parlez-nous de votre projet",
        submit: "Envoyer le message",
        sending: "Envoi en cours...",
        success: "Message envoyé !",
        successMessage: "Merci ! Nous reviendrons vers vous sous 24h.",
        error: "Une erreur est survenue. Veuillez réessayer."
      },
      info: {
        title: "Informations",
        address: "Dubai - DIFC - UAE",
        email: "contact@gragency.com",
        social: "@gragency",
        whatsapp: "Contacter sur WhatsApp"
      }
    },
    footer: {
      tagline: "Agence de croissance créative & media buying",
      location: "Dubai - DIFC - UAE",
      rights: "Tous droits réservés.",
      links: {
        services: "Services",
        packages: "Offres",
        about: "À propos",
        contact: "Contact"
      }
    }
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      packages: 'Packages',
      about: 'About',
      contact: 'Contact',
    },
    home: {
      hero: {
        headline: "Ideas first. Performance next.",
        subtext: "Creative growth & media buying agency based in Dubai. We transform your ideas into measurable results.",
        cta: "Request Strategy Call",
      },
      philosophy: {
        title: "Our Philosophy",
        subtitle: "A different approach to growth",
        step1: {
          title: "The Idea",
          description: "Everything starts with a powerful creative idea that captures attention."
        },
        step2: {
          title: "The Content",
          description: "We produce premium content that tells your story."
        },
        step3: {
          title: "The Ads",
          description: "Strategic media buying to maximize your reach."
        },
        step4: {
          title: "The Results",
          description: "Measurable growth and optimized return on investment."
        }
      },
      services: {
        title: "Our Services",
        subtitle: "5 pillars for your growth",
        service1: {
          title: "Original Idea Creation",
          description: "Unique creative concepts that stand out in your market."
        },
        service2: {
          title: "Content Production",
          description: "Premium photo & video content that engages your audience."
        },
        service3: {
          title: "Media Buying",
          description: "Strategic management of your multi-platform advertising campaigns."
        },
        service4: {
          title: "Performance Optimization",
          description: "Data-driven analysis and continuous improvement of your results."
        },
        service5: {
          title: "Growth Strategy",
          description: "Long-term plan to develop your brand and sales."
        },
        cta: "View all services"
      },
      why: {
        title: "Why GR Agency",
        subtitle: "What makes us different",
        reason1: {
          title: "Idea-First Approach",
          description: "We always start with the creative idea, not with tools."
        },
        reason2: {
          title: "Measurable Growth",
          description: "Every euro invested is tracked and optimized for maximum ROI."
        },
        reason3: {
          title: "Data-Driven",
          description: "Our decisions are based on data, not intuition."
        },
        reason4: {
          title: "Long-Term Strategy",
          description: "We build solid foundations for your sustainable success."
        }
      },
      stats: {
        title: "Results in Numbers",
        projects: "Completed Projects",
        budget: "Managed Ads Budget",
        growth: "Average Client Growth"
      },
      testimonials: {
        title: "What our clients say",
        subtitle: "Authentic testimonials",
        testimonial1: {
          text: "GR Agency transformed our marketing approach. Their creative vision combined with media buying expertise multiplied our results by 4 in 6 months.",
          author: "Sarah Martinez",
          position: "CEO, LuxeMode"
        },
        testimonial2: {
          text: "Finally an agency that understands that ideas come first. Their strategic approach allowed us to stand out in a saturated market.",
          author: "Ahmed Al-Rashid",
          position: "Founder, TechVista"
        },
        testimonial3: {
          text: "Professionalism, creativity and results. GR Agency exceeded all our expectations. Our advertising ROI increased by 380%.",
          author: "Claire Dubois",
          position: "Marketing Director, Wellness Pro"
        }
      },
      cta: {
        title: "Ready to take it to the next level?",
        subtitle: "Let's discuss your project and growth objectives",
        button: "Request Strategy Call"
      }
    },
    services: {
      hero: {
        title: "Our Services",
        subtitle: "5 pillars for your digital growth"
      },
      idea: {
        title: "Original Idea Creation",
        description: "The idea is at the heart of everything. Before producing, before promoting, we create unique concepts that capture attention and remain engraved in memories.",
        features: [
          "Strategic creative workshops",
          "Differentiating brand positioning",
          "Innovative campaign concepts",
          "Impactful storytelling"
        ]
      },
      content: {
        title: "Content Production",
        description: "Premium content that tells your story. Photo, video, graphics - every element is designed to engage your audience and reflect your brand's excellence.",
        features: [
          "Premium photo & video production",
          "Custom artistic direction",
          "Content optimized for each platform",
          "Professional post-production"
        ]
      },
      media: {
        title: "Media Buying",
        description: "Strategic and optimized management of your advertising investments. We maximize your reach and ROI on Meta, Google, TikTok, LinkedIn and more.",
        features: [
          "Multi-platform strategy",
          "Precise data-based targeting",
          "Continuous campaign optimization",
          "Intelligent budget allocation"
        ]
      },
      optimization: {
        title: "Performance Optimization",
        description: "Data-driven analysis in service of your growth. We test, measure and optimize every aspect of your campaigns to constantly improve your results.",
        features: [
          "Systematic A/B testing",
          "In-depth metrics analysis",
          "Conversion funnel optimization",
          "Detailed and actionable reporting"
        ]
      },
      strategy: {
        title: "Growth Strategy",
        description: "A long-term plan to sustainably develop your brand and sales. We support you through all stages of your growth.",
        features: [
          "Complete audit of your digital presence",
          "Personalized growth roadmap",
          "Ongoing strategic consulting",
          "Long-term support"
        ]
      },
      cta: {
        title: "Interested in our services?",
        button: "Let's discuss your project"
      }
    },
    packages: {
      hero: {
        title: "Our Packages",
        subtitle: "Solutions adapted to each stage of your growth"
      },
      essential: {
        name: "ESSENTIAL",
        tagline: "To start your growth",
        features: [
          "1 creative concept per month",
          "Basic content production",
          "1 advertising platform management",
          "Monthly reporting",
          "Email support"
        ]
      },
      growth: {
        name: "GROWTH",
        tagline: "To accelerate your results",
        badge: "Popular",
        features: [
          "3 creative concepts per month",
          "Premium content production",
          "Multi-platform management (Meta + Google)",
          "A/B testing & optimization",
          "Weekly reporting",
          "Monthly strategy calls",
          "Priority support"
        ]
      },
      dominant: {
        name: "DOMINANT",
        tagline: "To dominate your market",
        badge: "Premium",
        features: [
          "Unlimited creative concepts",
          "Unlimited premium content production",
          "Complete multi-platform management",
          "Personalized growth strategy",
          "Continuous optimization & advanced testing",
          "Real-time reporting",
          "Weekly strategy calls",
          "Dedicated account manager",
          "24/7 support"
        ]
      },
      cta: "Request Strategy Call",
      note: "Custom pricing based on your needs and objectives"
    },
    about: {
      hero: {
        title: "About GR Agency",
        subtitle: "Creative growth agency based in Dubai - DIFC"
      },
      who: {
        title: "Who we are",
        content: "GR Agency is a creative growth and media buying agency based in the heart of Dubai, in the prestigious Dubai International Financial Centre (DIFC). We help ambitious brands grow through a unique approach that places creative ideas at the center of every performance strategy."
      },
      philosophy: {
        title: "Our Philosophy",
        content: "We firmly believe that creativity is the engine of performance. Too many agencies focus solely on numbers and forget that behind every click, there's a human being to captivate. Our 'Ideas first, Performance next' approach allows us to create campaigns that truly resonate with your audience while delivering measurable results."
      },
      why_dubai: {
        title: "Why Dubai",
        content: "Based in DIFC, the financial and innovation hub of the Middle East, we are at the heart of a dynamic and international ecosystem. Dubai allows us to combine operational excellence, an international vision and access to high-growth markets in the MENA region and beyond."
      },
      method: {
        title: "Our Method",
        subtitle: "6 steps for your growth",
        step1: {
          title: "Discovery",
          description: "We analyze in depth your market, audience and objectives."
        },
        step2: {
          title: "Strategy",
          description: "We develop a custom creative and media strategy."
        },
        step3: {
          title: "Creation",
          description: "Our creative teams bring impactful concepts to life."
        },
        step4: {
          title: "Production",
          description: "We produce premium content adapted to each platform."
        },
        step5: {
          title: "Activation",
          description: "Launch and optimized management of your advertising campaigns."
        },
        step6: {
          title: "Optimization",
          description: "Continuous analysis and improvement of your performance."
        }
      }
    },
    contact: {
      hero: {
        title: "Contact Us",
        subtitle: "Let's discuss your project and growth objectives"
      },
      form: {
        name: "Full name",
        email: "Email",
        company: "Company",
        budget: "Estimated monthly budget",
        budgetOptions: {
          small: "< €5,000",
          medium: "€5,000 - €15,000",
          large: "€15,000 - €50,000",
          xlarge: "> €50,000"
        },
        message: "Tell us about your project",
        submit: "Send message",
        sending: "Sending...",
        success: "Message sent!",
        successMessage: "Thank you! We'll get back to you within 24h.",
        error: "An error occurred. Please try again."
      },
      info: {
        title: "Information",
        address: "Dubai - DIFC - UAE",
        email: "contact@gragency.com",
        social: "@gragency",
        whatsapp: "Contact on WhatsApp"
      }
    },
    footer: {
      tagline: "Creative growth & media buying agency",
      location: "Dubai - DIFC - UAE",
      rights: "All rights reserved.",
      links: {
        services: "Services",
        packages: "Packages",
        about: "About",
        contact: "Contact"
      }
    }
  }
};

export function getTranslations(lang: Language) {
  return translations[lang];
}
