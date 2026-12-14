/**
 * Personal birthday content configuration.
 * Do not put sensitive information here. This file is shipped to the browser.
 */

export type Memory = {
  id: string;
  image: string;
  alt: string;
  caption: string;
  date?: string;
  objectPosition?: string;
};

export type BirthdayContent = {
  recipientName: string;
  shortName: string;
  birthdayGreeting: string;
  heroSubtitle: string;
  invitation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
  heroImage: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
  memories: Memory[];
  letter: {
    title: string;
    revealLabel: string;
    paragraphs: string[];
    signature: string;
  };
  miniGame: {
    title: string;
    instruction: string;
    items: string[];
    completionMessage: string;
  };
  finalSurprise: {
    title: string;
    message: string;
    image: string;
    imageAlt: string;
  };
  music: {
    src: string;
    title: string;
  };
  footer: {
    closingLine: string;
    year: string;
  };
};

export const birthdayContent: BirthdayContent = {
  recipientName: "Wulan Nada Banda",
  shortName: "Wulan",
  birthdayGreeting: "Happy birthday, Wulan.",
  heroSubtitle: "A quiet little keepsake made just for you.",
  invitation: {
    eyebrow: "For Wulan Nada Banda",
    title: "A quiet little surprise.",
    subtitle: "Take a slow minute when you are ready.",
    ctaLabel: "Open your surprise",
  },
  heroImage: {
    src: "/images/hero-wulan.png",
    alt: "Wulan Beautiful",
    objectPosition: "center 20%",
  },
  memories: [
    {
      id: "memory-01",
      image: "/images/memories-01.png",
      alt: "Wulan mark lee",
      caption: "",
      objectPosition: "center 25%",
    },
    {
      id: "memory-02",
      image: "/images/memories-02.png",
      alt: "Wulan merem",
      caption: "",
      objectPosition: "center 25%",
    },
    {
      id: "memory-03",
      image: "/images/memories-03.png",
      alt: "Wulan selfie",
      caption: "",
      objectPosition: "center 25%",
    },
    {
      id: "memory-04",
      image: "/images/memories-04.png",
      alt: "Wulan kebolak",
      caption: "",
      objectPosition: "center 25%",
    },
    {
      id: "memory-05",
      image: "/images/memories-05.png",
      alt: "Wulan rektorat unpad",
      caption: "",
      objectPosition: "center 25%",
    },
  ],
  letter: {
    title: "A little note for you",
    revealLabel: "Open the letter",
    paragraphs: [
      "Happy birthday, my favorite person, The Nada Banda! 🤍",
      "I hope this new chapter brings you endless happiness, beautiful memories, and everything your heart has been wishing for.",
      "Keep smiling, keep growing, and keep being your wonderful self. May life always be kind to you, although I know you can be a little stubborn sometimes. 😂",
      "I'm grateful to have you in my life. Here's to more laughter, little adventures, and countless reasons to smile.",
      "Enjoy your special day, birthday girl. You deserve all the good things in this world. ❤️",
    ],
    signature: "With love, Farhan",
  },
  miniGame: {
    title: "A tiny birthday challenge",
    instruction: "Open each little keepsake to complete the surprise.",
    items: ["My favorite photo of you", "Something that make you smile", "What is that?"],
    completionMessage: "All keepsakes opened — your final surprise is ready below.",
  },
  finalSurprise: {
    title: "One last thing...",
    message: "Aku ini looohhhh",
    image: "/images/surprises-01.jpeg",
    imageAlt: "Aku loh ini",
  },
  music: {
    src: "/music/bout-you-nct-dream.mp3",
    title: "NCT DREAM '나의 소나기 (’Bout You)'",
  },
  footer: {
    closingLine: "Made for Wulan.",
    year: "2026",
  },
};

