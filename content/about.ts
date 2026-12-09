// The About page, as on the current site. `b` = bold, `i` = italic.
export type Run = { t: string; b?: boolean; i?: boolean };

export const about = {
  kicker: "Behind every thoughtful interface & effortless experience is a human",
  title: "(Hi, it's me. I'm the human!!)",
  polaroids: [
    { src: "/images/about/polaroids/hyderabad.jpg", caption: "From Hyderabad", x: 276, y: 349, w: 213, h: 277, rotate: -2 },
    { src: "/images/about/polaroids/child.jpg", caption: "", x: 497, y: 344, w: 218, h: 285, rotate: 4 },
    { src: "/images/about/polaroids/diploma.jpg", caption: "", x: 719, y: 345, w: 218, h: 285, rotate: -4 },
    { src: "/images/about/polaroids/newyork.jpg", caption: "To New York", x: 935, y: 335, w: 220, h: 285, rotate: 9 },
  ],
  welcome: "Welcome to my parallel universe :)",
  bio: [
    [
      { t: "My name, " }, { t: "Harshita", i: true }, { t: " means " }, { t: "“one who brings happiness.”", i: true },
      { t: " I try to bring that into my work by creating personalized experiences that " },
      { t: "feel intuitive, accessible and  effortlessly useful.", b: true },
    ],
    [
      { t: "With a background in computer science", b: true },
      { t: ", I approach design through systems thinking, understanding how things connect and " },
      { t: "moving towards the ideal, no matter how many times it must be rebuilt.", b: true },
      { t: " I’m " }, { t: "currently studying Human Computer Interaction at Pratt,", b: true },
      { t: " understanding how people and systems come together." },
    ],
    [
      { t: "Having lived across 5 different cities and cultures, I’ve mastered the art of being the \"new person.\" It has pushed me " },
      { t: "to meet new people, adapt fast, and empathize with people from diverse backgrounds.", b: true },
      { t: " Maybe that’s why design, at its core, feels so right to me." },
    ],
  ] as Run[][],
  sliceTitle: ["Slices of", "my life"],
  // x / y / w are pixels on the 1440-wide page of the live site.
  slices: [
    { n: "01", src: "/images/about/gallery/01.png", x: 219, y: 1782, w: 169, h: 205 },
    { n: "02", src: "/images/about/gallery/02.jpg", x: 138, y: 2182, w: 267, h: 204 },
    { n: "03", src: "/images/about/gallery/03.jpg", x: 491, y: 2040, w: 142, h: 195 },
    { n: "04", src: "/images/about/gallery/04.png", x: 623, y: 2261, w: 135, h: 151 },
    { n: "05", src: "/images/about/gallery/05.jpg", x: 827, y: 2119, w: 143, h: 188 },
    { n: "06", src: "/images/about/gallery/06.jpg", x: 1025, y: 2265, w: 260, h: 147 },
    { n: "07", src: "/images/about/gallery/07.jpg", x: 1025, y: 1860, w: 176, h: 234 },
    { n: "08", src: "/images/about/gallery/08.png", x: 938, y: 1542, w: 173, h: 201 },
    { n: "09", src: "/images/about/gallery/09-figjam.png", x: 721, y: 1597, w: 132, h: 176 },
    { n: "10", src: "/images/about/gallery/10.png", x: 399, y: 1542, w: 163, h: 212 },
  ],
  work: [
    { place: "Woven By Toyota", role: "Product Design Consultant" },
    { place: "School Of Leadership", role: "Product Design Consultant" },
    { place: "Saciva", role: "Product Design Consultant", href: "/saciva" },
    { place: "Homezen Innovations", role: "Product Designer" },
    { place: "Invisible Technologies", role: "Conversation AI Engineer - Google's Gemini", href: "https://invisibletech.ai/" },
    { place: "Hpe", role: "Product Development Intern" },
  ] as { place: string; role: string; href?: string }[],
  education: [
    { place: "Pratt Institute", role: "M. S. Information Experience Design" },
    { place: "Manipal Institute Of Technology", role: "BTech. Computer & Communication Engineering" },
  ],
  hello: "Say hello <3",
  helloSub: "Would love to talk projects, collaborations, or anything design!",
  linkedin: "https://www.linkedin.com/in/harshita-dandu/",
  email: "mailto:harshitadandu07@gmail.com",
};
