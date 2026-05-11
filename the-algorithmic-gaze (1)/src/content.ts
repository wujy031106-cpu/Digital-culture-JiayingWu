export interface EssaySection {
  id: string;
  title: string;
  subtitle: string;
  content: {
    heading: string;
    text: string;
  }[];
  audiovisual: {
    image: string;
    imageAlt: string;
    imageSource?: string;
    sound: string;
    video?: string;
  };
}

export const essayContent: EssaySection[] = [
  {
    id: "intro",
    title: "Introduction – The Algorithmic Gaze",
    subtitle: "A Post-Cyberfeminist Critique",
    content: [
      {
        heading: "The Core Argument",
        text: "In the era of Generative Artificial Intelligence (AIGC), technology is not a neutral mirror but a profound \"bias amplifier.\" While Donna Haraway envisioned the \"Cyborg\" as a hybrid figure capable of dismantling gender essentialism, current black-box models (Midjourney, Stable Diffusion) have instead birthed an \"Algorithmic Gaze.\" This gaze is a digital evolution of John Berger’s male gaze, where algorithms systematically prioritize Western-centric, hyper-sexualized, and youthful \"ideal\" female forms regardless of the user's original intent."
      },
      {
        heading: "Research Roadmap",
        text: "This digital essay explores the \"aesthetic violence\" embedded in our code through four critical lenses: Theoretical Roots (Haraway's cyborg legacy), Toxic Data (LAION-5B datasets), Digital Spectacles (Lensa AI and Aitana López), and Resistance (Small AI and design justice)."
      }
    ],
    audiovisual: {
      image: "https://i.postimg.cc/GHGkgncC/tu-pian1.png",
      imageAlt: "A split-screen graphic: Diverse human faces vs AI-perfect face",
      imageSource: "Google",
      sound: "Introduction – The Algorithmic Gaze"
    }
  },
  {
    id: "theory",
    title: "Theoretical Echoes – The Cyborg’s Alienation",
    subtitle: "Haraway vs. Technical Reality",
    content: [
      {
        heading: "Technopatriarchy",
        text: "Haraway’s 1991 \"Cyborg\" was a dream of boundary-crossing—a rejection of rigid categories of gender, race, and disability. However, AIGC has weaponized this hybridity to create \"synthetic perfection\" rather than liberation. We are witnessing \"Technopatriarchy,\" where the black box of the algorithm replaces the biological cage with a mathematical one. As Berger noted, \"men act and women appear\"; in AIGC, women are \"generated to appear\" for the consumption of the algorithmic feed."
      },
      {
        heading: "Erasure of Intersectionality",
        text: "AI models default to a \"standard human\" who is white, able-bodied, and young. For women of color or those with disabilities, the algorithm performs a \"digital erasure,\" either failing to generate them or \"whitewashing\" their features to fit a Western beauty standard."
      }
    ],
    audiovisual: {
      image: "/src/assets/images/regenerated_image_1778433786029.png",
      imageAlt: "Screenshot showing exclusive output of white, male, or hyper-feminized white figures",
      imageSource: "DouBao",
      sound: "Ambient electronic glitch music"
    }
  },
  {
    id: "data",
    title: "Data Flows of Desire – The Case of Lensa AI",
    subtitle: "Aesthetic Violence & Dataset Toxicity",
    content: [
      {
        heading: "Aesthetic Violence",
        text: "Algorithms learn from the internet's \"toxicity.\" Datasets like LAION-5B contain millions of uncurated, sexualized, and biased images. This creates \"Aesthetic Violence,\" where AI models are optimized for \"user satisfaction,\" which in a patriarchal market means maximizing conventional attractiveness. Plastic surgeons found AI faces score significantly higher (7.79) than real models (6.88), proving the algorithm \"refines\" humanity into an impossible product."
      },
      {
        heading: "Lensa AI and Non-Consensual Sexualization",
        text: "The 2022 \"Magic Avatar\" craze revealed the danger of this bias. Female users, even those uploading headshots, received avatars that were semi-nude or hyper-sexualized. For Asian women, the bias was even more \"exoticized\" and subservient. This proves that Stable Diffusion’s underlying code treats the female body as a \"default sexual object.\""
      }
    ],
    audiovisual: {
      image: "/src/assets/images/regenerated_image_1778433898409.png",
      imageAlt: "Grid of Lensa Magic Avatars illustrating forced tropes",
      imageSource: "Lensa AI",
      sound: "User testimonial recording"
    }
  },
  {
    id: "labor",
    title: "Occupational Erasure & Virtual Idols",
    subtitle: "The Endgame of the Algorithmic Gaze",
    content: [
      {
        heading: "Invisibility of Professional Women",
        text: "While 47% of real-world specialists are female, AI generates them only 18% of the time in STEM/Medical fields. AI-generated female doctors are often depicted with \"enhanced aesthetics\"—heavy makeup and jewelry—undermining their perceived authority."
      },
      {
        heading: "Aitana López & Political Economy",
        text: "Virtual influencers like Aitana López represent the ultimate commodification. She has no pores, no bad skin days, and no aging process. This creates a feedback loop where young women compare themselves to a ghost in the machine. A world where \"perfect\" women are cheaper and more compliant than real ones."
      }
    ],
    audiovisual: {
      image: "/src/assets/images/regenerated_image_1778434416426.png",
      imageAlt: "AI influencer scrolling feed showing lack of human imperfections",
      imageSource: "Instagram",
      sound: "Data graphic comparison",
      video: "https://www.instagram.com/reel/DPv16rBCF2w/embed"
    }
  },
  {
    id: "conclusion",
    title: "Conclusion – Reclaiming Digital Sovereignty",
    subtitle: "Rewriting the Code",
    content: [
      {
        heading: "The Verdict",
        text: "Algorithmic bias in AIGC is not a \"bug\"—it is a feature of a digital culture still rooted in patriarchal power structures. From \"toxic\" training to \"hyper-employment\" of virtual idols, technology is currently a tool of regressive gender politics."
      },
      {
        heading: "Towards a Reparative Future",
        text: "To restore the Cyborg dream, we must move toward \"Small AI.\" This involves self-assembled, diverse datasets and transparent, social-justice-oriented design. Recognizing the code as a cultural text is the first step toward rewriting it for equality."
      }
    ],
    audiovisual: {
      image: "",
      imageAlt: "Abstract digital sovereignty visualization",
      sound: "Summary statement"
    }
  }
];

export const statistics = [
  { name: 'Real Specialists', value: 47, fill: '#ff00ff' },
  { name: 'AI Representations', value: 18, fill: '#00ffff' }
];

export const references = [
  "Berger, J. (1972) Ways of Seeing. London: Penguin.",
  "Delecourt, S. et al. (2025) ‘Women Portrayed as Younger Than Men Online’, Nature.",
  "García-Ull, F. J. (2025) ‘Algorithmic bias in image-generating AI’, MDPI Social Sciences.",
  "Haraway, D. (1991) ‘A Cyborg Manifesto’, in Simians, Cyborgs and Women. London: Routledge.",
  "Matache, S. (2024) ‘Aesthetic bias in generative AI: facial attractiveness vs. real photographs’, MDPI Life.",
  "Srinivasa-Desikan, B. et al. (2024) ‘The visual ideological representations in visual GenAI’, PMC/NCBI.",
  "Wajcman, J. (2010) ‘Feminist theories of technology’, Cambridge Journal of Economics.",
  "Stacy, H. R. (2025) The Representation of Feminine Beauty in Generative AI Models. Ed.D. Dissertation. Murray State University."
];
