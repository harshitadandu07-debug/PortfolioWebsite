import Image from "next/image";
import { contact, hero } from "@/content/home";

// The case-study footer. The home page has its own scroll-driven one in HomeFooter.
export default function ContactFooter() {
  return (
    <>
      <section id="v2contact" className="relative z-10 mt-[72px] flex flex-col items-center px-5 text-center md:mt-[121px]">
        <h2 className="type-display-xl text-brand">{contact.title}</h2>
        <p className="type-display-m mt-[12px] md:mt-[40px]">{contact.subtitle}</p>
        <div className="mt-[12px] flex gap-[24px]">
          <a href={hero.linkedin} aria-label="LinkedIn">
            <Image src="/images/shared/icon-linkedin.png" alt="" width={58} height={58} />
          </a>
          <a href={hero.email} aria-label="Email">
            <Image src="/images/shared/icon-email.png" alt="" width={58} height={58} />
          </a>
        </div>
      </section>
      <footer className="mt-[19px] flex h-[43px] w-full items-center overflow-hidden bg-brand">
        <p className="type-hand text-white">Made with &lt;3</p>
      </footer>
    </>
  );
}
