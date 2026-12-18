import Image from "next/image";
import { contact, hero } from "@/content/home";

// The case-study footer. The home page has its own scroll-driven one in HomeFooter.
export default function ContactFooter() {
  return (
    <>
      <section id="v2contact" className="relative z-10 mt-[72px] flex flex-col items-center px-5 text-center md:mt-[121px]">
        <h2 className="font-display text-[48px] font-medium leading-[1.2] text-brand md:text-[80px]">{contact.title}</h2>
        <p className="mt-[12px] font-display text-[22px] leading-[1.2] md:text-[32px]">{contact.subtitle}</p>
        <div className="mt-[12px] flex gap-[24px]">
          <a href={hero.linkedin} aria-label="LinkedIn">
            <Image src="/images/shared/icon-linkedin.png" alt="" width={58} height={58} />
          </a>
          <a href={hero.email} aria-label="Email">
            <Image src="/images/shared/icon-email.png" alt="" width={58} height={58} />
          </a>
        </div>
      </section>
      <footer className="mt-[19px] h-[43px] w-full overflow-hidden bg-brand">
        <p className="page font-hand text-[36px] leading-[48px] text-white">Made with &lt;3</p>
      </footer>
    </>
  );
}
