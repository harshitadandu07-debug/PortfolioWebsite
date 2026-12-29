import { existsSync } from "node:fs";
import path from "node:path";
import AboutGallery from "./AboutGallery";
import AboutPortrait from "./AboutPortrait";
import HeroRoleAnnotation from "../home/HeroRoleAnnotation";
import { photos, galleryPath as dir } from "./gallery-data";
import "./about.css";

// Don't render broken images while exact Figma exports are being supplied.
const available = (src: string) => existsSync(path.join(process.cwd(), "public", src));
const visiblePhotos = photos.map((photo) => ({
  ...photo,
  decorations: photo.decorations?.filter((item) => available(item.src)),
}));

type Entry = { name: string; role: string; years?: string; href?: string };
const discovery = "https://www.discoveryeducation.com/";
const hpe = "https://www.hpe.com/";
const experience: Entry[] = [
  { name: "Discovery Education", role: "Product Design Intern, Growth", years: "2026", href: discovery },
  { name: "Woven by Toyota", role: "Product Design Consultant", years: "2025" },
  { name: "School of Leadership", role: "Product Design Consultant", years: "2025" },
  { name: "Saciva", role: "Product Design Consultant", years: "2025" },
  { name: "Invisible Technologies", role: "Conversation AI Engineer", years: "2024" },
  { name: "Hewlett Packard Enterprise (HPE)", role: "Design Engineering Intern", years: "2024", href: hpe },
  { name: "Katlog Furnishings", role: "Product Designer", years: "2023" },
];
const leadership: Entry[] = [
  { name: "Graduate Assistant", role: "SI Academic Programs Graduate Assistant", years: "2026" },
  { name: "Base44", role: "Campus Ambassador", years: "2026" },
  { name: "Graduate Assistant", role: "Pratt K12 Center", years: "2025" },
  { name: "UXAThon", role: "3rd Place", years: "2025" },
];
const education: Entry[] = [
  { name: "Pratt Institute", role: "M.S. Information Experience Design", years: "2025–27" },
  { name: "Manipal Institute of Technology", role: "B.Tech. Computer Science", years: "2020–24" },
];

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function ResumeSection({ title, items }: { title: string; items: Entry[] }) {
  return (
    <section className="about-resume-section" aria-label={title}>
      <h2 className="type-h3">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.name + item.role}>
            <div className="about-resume-description">
              <span className="about-resume-company">{item.href ? <ExternalLink href={item.href}>{item.name}</ExternalLink> : item.name}</span>
              <span className="about-resume-dot" aria-hidden="true">&nbsp;∙&nbsp;</span>
              <span className="about-resume-role">{item.role}</span>
            </div>
            {item.years && <span className="about-resume-date">{item.years}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function About() {
  return (
    <article className="about-revamp home-page">
      <section className="about-intro" aria-label="About Harshita">
        <div className="about-intro-content">
          <h1 className="type-display-m !font-normal">Behind every <span>thoughtful interface &amp; effortless experience</span> is (a human)</h1>
          <div className="about-intro-body type-body-s md:type-body-xs">
            <p>Hi, I’m Harshita, a product designer based in New York City. I’m endlessly curious, a self-proclaimed jack of all trades, and always a work in progress.</p>
            <p>Previously, I worked on the growth team at <ExternalLink href={discovery}>Discovery Education</ExternalLink>, designing consumer experiences across web and mobile and scaling design systems. Before that, I worked at <ExternalLink href={hpe}>HPE</ExternalLink> and a startup, designing enterprise tools and building products from 0 to 1.</p>
          </div>
        </div>
        <figure className="about-portrait">
          <HeroRoleAnnotation text="Yes, that’s me! I’m the human." variant="about" />
          <AboutPortrait src={`${dir}/portrait.jpg`} />
        </figure>
      </section>
      <AboutGallery photos={visiblePhotos} />
      <div className="about-resume type-body-xs">
        <ResumeSection title="Experience" items={experience} />
        <div className="about-resume-secondary">
          <ResumeSection title="Leadership & Recognition" items={leadership} />
          <ResumeSection title="Education" items={education} />
        </div>
      </div>
    </article>
  );
}
