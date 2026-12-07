/**
 * Featured Projects template — swap copy, images, and techStack when wiring real projects.
 */
window.FEATURED_PROJECTS = [
  {
    slug: "libreng-sakay",
    label: "Featured Project",
    title: "Libreng Sakay",
    description:
      "A full-stack, real-time tracker for Tanza’s municipal Libreng Sakay modern jeepneys, built to cut long waits for local commuters. The rider web app and driver Android app launched with 2,900+ active users.",
    layout: "image-left",
    media: {
      src: "images/projects/librengsakay/766071853_27438568089148182_1610917904191134520_n.jpg",
      alt: "Libreng Sakay live jeep map showing the next arrival at Mulawin",
      fit: "contain"
    },
    techStack: [
      { name: "Next.js", icon: "simple-icons:nextdotjs", color: "#FFFFFF" },
      { name: "TypeScript", key: "TypeScript" },
      { name: "Node.js", icon: "simple-icons:nodedotjs", color: "#339933" },
      { name: "Flutter", key: "Flutter" },
      { name: "MapLibre GL", icon: "simple-icons:maplibre", color: "#396CB2" },
      { name: "PWA", icon: "simple-icons:pwa", color: "#5A0FC8" },
      { name: "WebSocket", icon: "mdi:access-point", color: "#0EA5E9" },
      { name: "Redis", icon: "simple-icons:redis", color: "#FF4438" },
      { name: "PostgreSQL", icon: "simple-icons:postgresql", color: "#4169E1" },
      { name: "PostGIS", icon: "mdi:vector-polygon", color: "#336791" }
    ],
    links: {
      demo: "https://libresakay.moolahtech.com/"
    }
  },
  {
    slug: "pirates-way-finder",
    label: "Featured Project",
    title: "Pirates Way Finder",
    description:
      "A multi-floor routing app that compares Dijkstra's and A* algorithms. It features real-time visualization, accessibility-aware pathfinding (wheelchair routes, stair avoidance), and dynamic cost adjustments for optimal navigation.",
    layout: "image-right",
    media: {
      src: "images/projects/pirateswayfinder/animation.gif",
      alt: "Pirates Way Finder map routing and pathfinding visualization"
    },
    techStack: [
      { name: "FastAPI", key: "FastAPI" },
      { name: "MongoDB", key: "MongoDB" },
      {
        name: "Dijkstra & A*",
        icon: "mdi:graph-outline",
        color: "#7C3AED"
      },
      { name: "React Native", key: "React Native" },
      { name: "Expo", key: "Expo" },
      { name: "Leaflet", icon: "simple-icons:leaflet", color: "#199900" },
      {
        name: "React Navigation",
        icon: "mdi:navigation-variant",
        color: "#0EA5E9"
      }
    ],
    links: {
      repo: "https://github.com/prchlmrie/pirates-way-finder"
    }
  },
  {
    slug: "trendpulse",
    label: "Featured Project",
    title: "TrendPulse",
    description:
      "It is an AI platform that helps small vendors spot rising market opportunities before they peak. It analyzes online signals with machine learning to give product recommendations, profit scores, and personalized insights.",
    layout: "image-left",
    media: {
      alt: "TrendPulse AI vendor insights platform screenshots",
      gallery: [
        "images/projects/trendpulse/1.jpeg",
        "images/projects/trendpulse/2.jpeg",
        "images/projects/trendpulse/3.jpeg"
      ],
      interval: 4500
    },
    techStack: [
      { name: "FastAPI", key: "FastAPI" },
      {
        name: "SQLAlchemy + SQLite",
        icon: "simple-icons:sqlite",
        color: "#003B57"
      },
      { name: "ChromaDB", icon: "simple-icons:chromadb", color: "#FF6F61" },
      { name: "OpenAI API", key: "OpenAI" },
      { name: "React 19", key: "React" },
      { name: "Vite", key: "Vite" },
      { name: "Tailwind CSS", key: "Tailwind" },
      {
        name: "React Router",
        icon: "simple-icons:reactrouter",
        color: "#CA4245"
      },
      { name: "Docker", key: "Docker" },
      { name: "Python", key: "Python" },
      { name: "TypeScript", key: "TypeScript" },
      {
        name: "Uvicorn",
        icon: "simple-icons:uvicorn",
        color: "#416682"
      }
    ],
    links: {
      demo: "https://trendpulse-web.onrender.com/",
      repo: "https://github.com/prchlmrie/trend-pulse"
    }
  }
];
