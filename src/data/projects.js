// src/data/projects.js

import dzeinImage from "../images/dzein.jfif";
import oneImage from "../images/one.jfif";
import sipImage from "../images/sip.jfif";
import hookahImage from "../images/hookah.jfif";
import wigImage from "../images/wig0.jpeg";

const projects = [

    {
    id: "Wigs4U",
    name: "Wigs4U",
    tagline: "Premium wig sale platform",
    description:
      "A premium wig sale platform designed to make event experiences more memorable. Wigs4U provides customers with an elegant way to discover, buy, and enjoy luxury wigs for private events, celebrations, and special occasions.",
    problem:
      "Booking premium wig experiences can be inconvenient when customers have to rely on informal communication and scattered information. Wigs4U creates a more polished experience for discovering and booking luxury wigs.",
    stack: ["React", "Vite", "Tailwind CSS", "JavaScript", "Responsive UI"],
    github: "https://github.com/codewithmkay/wigs.git",
    demo: "https://wigs-six.vercel.app/",
    image: wigImage,
    color: "#14B8A6",
  },
  

  {
    id: "one-percent",
    name: "One Percent",
    tagline: "Financial education & market awareness",
    description:
      "A collaborative React project focused on promoting self-regulation in financial markets through education, interactive tools, and accessible trading resources.",
    problem:
      "Financial markets can be difficult to navigate without reliable education and responsible decision-making tools. One Percent focuses on making financial concepts and trading resources easier to understand and explore.",
    stack: ["React", "JavaScript", "CSS", "REST APIs", "Responsive UI"],
    github: "https://github.com/codewithmkay/OnePercent",
    demo: "https://one-percent-react-revival-v2.onrender.com/",
    image: oneImage,
    color: "#4F8CFF",
  },



  {
    id: "dzein-rentals",
    name: "Dzein Rentals",
    tagline: "Premium car rental platform",
    description:
      "A premium car rental platform designed to deliver a seamless, luxury-driven booking experience. Dzein Rentals helps local users and international travelers discover high-end SUVs and premium vehicles with a focus on comfort, reliability, and style.",
    problem:
      "Traditional car rental experiences can feel fragmented and outdated. Dzein Rentals focuses on presenting premium vehicles through a polished digital experience that makes discovering and choosing a rental simple and engaging.",
    stack: ["React", "Vite", "Tailwind CSS", "JavaScript", "Responsive UI"],
    github: "https://github.com/codewithmkay/dzein-rentals",
    demo: "https://dzein-rentals.netlify.app/",
    image: dzeinImage,
    color: "#C9A876",
  },

  {
    id: "sip-sync",
    name: "Sip Sync",
    tagline: "Personalized cocktail discovery",
    description:
      "A modern web application that helps users discover cocktails based on their preferences. Users can browse popular drinks, search by name, take a quick quiz for personalized recommendations, or discover something unexpected with a random cocktail.",
    problem:
      "Finding the right cocktail can involve searching through endless recipes without knowing what actually matches your preferences. Sip Sync turns cocktail discovery into a more interactive and personalized experience.",
    stack: ["React", "Vite", "JavaScript", "API Integration", "Responsive UI"],
    github: "https://github.com/codewithmkay/sip-sync",
    demo: "https://sip-sync-pi.vercel.app/",
    image: sipImage,
    color: "#B77BFF",
  },



  
];

export default projects;
