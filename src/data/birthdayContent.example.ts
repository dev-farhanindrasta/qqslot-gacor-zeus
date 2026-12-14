/**
 * Copy this file to src/data/birthdayContent.ts and replace every placeholder.
 * Do not put sensitive information here. This file is shipped to the browser.
 */

export type Memory = {
  id: string;
  image: string;
  alt: string;
  caption: string;
  date?: string;
};

export const birthdayContent = {
  recipientName: "Wulan Nada Banda",
  birthdayGreeting: "Happy birthday, Wulan.",
  heroImage: {
    src: "/images/hero-wulan.png",
    alt: "Wulan Beautiful",
  },
  memories: [
    {
      id: "memory-01",
      image: "/images/memories-01.png",
      alt: "Wulan mark lee",
      caption: "",
    },
    {
      id: "memory-02",
      image: "/images/memories-02.png",
      alt: "Wulan merem",
      caption: "",
    },
    {
      id: "memory-03",
      image: "/images/memories-03.png",
      alt: "Wulan selfie",
      caption: "",
    },
    {
      id: "memory-04",
      image: "/images/memories-04.png",
      alt: "Wulan kebolak",
      caption: "",
    },
    {
      id: "memory-05",
      image: "/images/memories-05.png",
      alt: "Wulan rektorat unpad",
      caption: "",
    },
  ] satisfies Memory[],
  letter: {
    title: "A little note for you",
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
    // Use personal trivia only when you provide verified facts.
    items: ["My favorite photo of you", "Something that make you smile", "What is that?"],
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
};
