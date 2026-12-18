import Image from "next/image";
import type { Img, StoryBlock, StoryData } from "@/content/case-studies/story-types";
import ContactFooter from "@/components/layout/ContactFooter";
import NextStory from "./NextStory";
import RailSideNav from "./RailSideNav";
import HeroVideo from "./bloom/HeroVideo";

// Discovery Education / SoL look (blue accent, light eyebrows, grey cards), laid out as a fluid column so it works
// from phones to desktop.
const BLUE = "text-[#3a60fe]";
const col = "measure mx-auto"; // centred 8-of-12 reading column (Figma grid)
const eyebrow = `type-h3 text-[#6e6e6e] ${col}`;
const heading = `type-h2 mt-3 text-black ${col}`;
const body = `type-body-m text-[#3d3d3d] ${col} [&_b]:font-semibold [&_b]:text-black [&_strong]:font-semibold [&_strong]:text-black`;

const Html = ({ html, className = "", as: Tag = "p" }: { html: string; className?: string; as?: "p" | "span" | "li" }) => (
  <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

function Pic({ i, className = "", sizes = "(min-width: 1264px) 1200px, 100vw" }: { i: Img; className?: string; sizes?: string }) {
  return <Image src={i.src} alt={i.alt ?? ""} width={i.w} height={i.h} sizes={sizes} className={`h-auto w-full ${className}`} draggable={false} />;
}

function Anchored({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <div id={id ? `cs-${id}` : undefined} className={`scroll-mt-[72px] ${className}`}>
      {children}
    </div>
  );
}

function Video({ src, w, h }: { src?: string; w: number; h: number }) {
  if (src) return <video src={src} autoPlay loop muted playsInline className="block h-full w-full object-cover" />;
  return (
    <div role="img" aria-label="Video placeholder" className="flex h-full w-full items-center justify-center bg-[#ececec] px-3 text-center font-body text-[14px] text-[#8a8a8a]" style={{ aspectRatio: `${w}/${h}` }}>
      Video placeholder
    </div>
  );
}

function Block({ b }: { b: StoryBlock }) {
  switch (b.t) {
    case "section":
      return (
        <Anchored id={b.id} className={`section-gap ${b.center ? "text-center" : ""}`}>
          <p className={eyebrow}>{b.eyebrow}</p>
          {b.heading && <h2 className={`${heading} ${b.accent ? BLUE : ""}`}>{b.heading}</h2>}
          {b.body && (
            <div className="mt-4 space-y-4">
              {b.body.map((t) => (
                <Html key={t} html={t} className={body} />
              ))}
            </div>
          )}
          {b.bullets && (
            <div className="mt-4">
              {b.bulletsLabel && <p className={`${body} mb-2 font-medium`}>{b.bulletsLabel}</p>}
              <ul className={`${body} list-disc space-y-2 pl-6`}>
                {b.bullets.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}
        </Anchored>
      );
    case "media":
      return (
        <figure className="mt-6 md:mt-8">
          <div className={b.card ? "grid gap-4 md:grid-cols-2" : "flex flex-col gap-6 md:gap-10"}>
            {b.items.map((i) => (
              <div key={i.src} className={`mx-auto w-full overflow-hidden rounded-[8px] ${b.card ? "bg-[#f8f8f8]" : ""}`} style={{ maxWidth: b.card ? undefined : b.max }}>
                <Pic i={i} />
              </div>
            ))}
          </div>
          {b.caption && <figcaption className="type-body-xs mt-3 text-center text-[#6e6e6e]">{b.caption}</figcaption>}
          {b.callouts && (
            <ul className="mx-auto mt-5 grid max-w-[760px] gap-x-8 gap-y-2 type-body-xs text-[#6e6e6e] sm:grid-cols-2">
              {b.callouts.map((c) => (
                <li key={c} className="flex gap-2"><span className={BLUE}>•</span>{c}</li>
              ))}
            </ul>
          )}
        </figure>
      );
    case "cluster":
      return (
        <figure className="mt-6 md:mt-8">
          <div className={`flex justify-center ${b.card ? "rounded-[8px] bg-[#f8f8f8] px-4 py-10 md:py-16" : ""}`}>
            <div className="relative w-full" style={{ maxWidth: b.w, aspectRatio: `${b.w}/${b.h}` }}>
              {b.items.map((i) => (
                <div key={i.src} className="absolute" style={{ left: `${(i.x / b.w) * 100}%`, top: `${(i.y / b.h) * 100}%`, width: `${(i.w / b.w) * 100}%` }}>
                  <Pic i={i} sizes="300px" />
                </div>
              ))}
            </div>
          </div>
          {b.caption && <figcaption className="type-body-xs mt-3 text-center font-medium text-[#6e6e6e]">{b.caption}</figcaption>}
        </figure>
      );
    case "columns":
      return (
        <div className="section-gap grid gap-12 md:grid-cols-2 md:gap-x-[var(--gutter)]">
          {b.cols.map((c, ci) => (
            <Anchored key={ci} id={c.id}>
              {c.eyebrow && <p className={eyebrow}>{c.eyebrow}</p>}
              {c.heading && <h3 className="type-body-l mt-3 font-semibold text-black">{c.heading}</h3>}
              {c.body && <Html html={c.body} className={`${body} mt-4`} />}
              {(c.image || c.video) && (
                <figure className="mt-6">
                  <div className="overflow-hidden rounded-[8px] bg-[#f8f8f8]">
                    {c.image ? <Pic i={c.image} sizes="(min-width: 768px) 500px, 100vw" /> : <div className="flex justify-center py-6"><div className="w-[min(358px,90%)] overflow-hidden rounded-[8px]" style={{ aspectRatio: `${c.video!.w}/${c.video!.h}` }}><Video src={c.video!.src} w={c.video!.w} h={c.video!.h} /></div></div>}
                  </div>
                  {c.caption && <Html html={c.caption} className="type-body-xs mt-3 text-center font-medium text-[#6e6e6e] [&_b]:text-black" />}
                </figure>
              )}
            </Anchored>
          ))}
        </div>
      );
    case "pair":
      return (
        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-x-[var(--gutter)]">
          <Anchored className="">
            <p className={eyebrow}>Post-Questionnaire Key Insights</p>
            <h3 className="type-body-l mt-3 font-semibold text-black">{b.left.heading}</h3>
            <p className={`${body} mt-3`}>{b.left.body}</p>
          </Anchored>
          <div className="md:pt-[26px]">
            <h3 className="type-body-l font-semibold text-black md:mt-3">{b.right.heading}</h3>
            <p className={`${body} mt-3`}>{b.right.body}</p>
          </div>
        </div>
      );
    case "research":
      return (
        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2">
          <div className="rounded-[8px] bg-[#f8f8f8] p-5">
            <div className="flex items-start gap-3">
              <div className="w-[34%] overflow-hidden rounded-[8px]"><Pic i={b.people[0]} sizes="200px" /></div>
              <div className="flex-1 overflow-hidden rounded-[8px]"><Pic i={b.people[1]} sizes="400px" /></div>
            </div>
            <Html html={b.peopleCaption} className="type-body-xs mt-4 text-[#6e6e6e] [&_b]:font-semibold [&_b]:text-[#7a4ab0]" />
          </div>
          <div className="overflow-hidden rounded-[8px] bg-[#f8f8f8]"><Pic i={b.card} sizes="(min-width: 768px) 500px, 100vw" /></div>
        </div>
      );
    case "northstar":
      return (
        <div className="section-gap text-center">
          <p className={eyebrow}>{b.eyebrow}</p>
          <p className="type-h2 mx-auto mt-4 max-w-[706px] font-medium text-[#3d3d3d]">{b.text}</p>
        </div>
      );
    case "phones":
      return (
        <div className="mt-10 flex justify-center gap-4 md:gap-8">
          {b.videos.map((v) => (
            <div key={v.src} className="relative w-[min(168px,42vw)]" style={{ aspectRatio: `${v.frame.w}/${v.frame.h}` }}>
              <div className="absolute overflow-hidden rounded-[10px]" style={{ left: "6%", top: "7.2%", width: "87%", height: "74%" }}>
                <Video src={v.src} w={145} h={302} />
              </div>
              <Pic i={v.frame} className="pointer-events-none absolute inset-0" sizes="168px" />
            </div>
          ))}
        </div>
      );
    case "video":
      return (
        <figure className="mt-8 flex flex-col items-center md:mt-10">
          <div className="w-full overflow-hidden rounded-[16px]" style={{ maxWidth: b.wide ? b.w : Math.min(b.w, 183), aspectRatio: `${b.w}/${b.h}` }}>
            <Video src={b.src} w={b.w} h={b.h} />
          </div>
          {b.caption && <figcaption className={`mt-4 text-center ${eyebrow}`}>{b.caption}</figcaption>}
        </figure>
      );
    case "stats":
      return (
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {b.items.map((s) => (
            <div key={s.n} className="flex flex-col items-center justify-center rounded-[8px] bg-[#f8f8f8] px-6 py-8 text-center">
              <p className="type-metric text-[#324cd5]">{s.n}</p>
              <p className="type-body-m mt-2 font-medium text-[#393f5e]">{s.label}</p>
            </div>
          ))}
        </div>
      );
    case "note":
      return <Html html={b.body} className={`type-body-m mt-12 text-black ${col}`} />;
    case "slots":
      return (
        <figure className="mt-6 md:mt-8">
          <div className={`grid gap-4 ${b.items.length > 1 ? "md:grid-cols-2" : ""}`}>
            {b.items.map((i) => (
              <div
                key={i.label}
                role="img"
                aria-label={`Image placeholder: ${i.label}`}
                className="flex w-full items-center justify-center rounded-[8px] border border-dashed border-[#c9c9c9] bg-[#f4f4f4] px-6 text-center font-body text-[14px] leading-[1.4] text-[#8a8a8a]"
                style={{ aspectRatio: `${i.w}/${i.h}` }}
              >
                <span>
                  <span className="block text-[12px] uppercase tracking-[0.1em]">Image placeholder</span>
                  <span className="mt-1 block">{i.label}</span>
                </span>
              </div>
            ))}
          </div>
          {b.caption && <figcaption className="type-body-xs mt-3 text-center text-[#6e6e6e]">{b.caption}</figcaption>}
        </figure>
      );
    case "gallery":
      return (
        <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
          {b.slides.map((s) => (
            <div key={s.src} className="relative w-[88%] shrink-0 snap-center overflow-hidden rounded-[8px] bg-[#f8f8f8] md:w-full" style={{ aspectRatio: b.aspect ?? 1008 / 520 }}>
              <Image src={s.src} alt={s.alt ?? ""} fill sizes="(min-width: 1264px) 1200px, 88vw" className="object-cover" draggable={false} />
            </div>
          ))}
        </div>
      );
  }
}

export default function Story({ data }: { data: StoryData }) {
  const { hero } = data;
  const [left, center, right] = hero.phones ?? [];
  return (
    <main className="bg-white">
      <RailSideNav sections={data.nav} />

      {hero.video ? (
        <section className="w-full pb-10 pt-[88px] md:pb-16 md:pt-[112px]" style={{ background: hero.gradient }}>
          <div className="page"><div className="relative mx-auto aspect-video w-full lg:max-w-[calc(var(--content-max)_-_204px)] overflow-hidden rounded-[16px] bg-black shadow-[0_16px_48px_rgba(0,0,0,0.18)]">
            <HeroVideo src={hero.video.src} poster={hero.video.poster} label={hero.video.label} />
          </div></div>
        </section>
      ) : (
      <section className="relative h-[clamp(360px,46vw,640px)] w-full overflow-hidden" style={{ background: hero.gradient }}>
        {hero.image && <Image src={hero.image} alt="" fill sizes="100vw" priority className="object-cover opacity-60 mix-blend-soft-light" />}
        {hero.ui && (
          <div className="absolute left-1/2 top-[16%] w-[clamp(280px,46%,654px)] -translate-x-1/2">
            <Pic i={hero.ui} sizes="654px" className="drop-shadow-[0_10px_30px_rgba(0,0,0,0.25)]" />
          </div>
        )}
        {center && (
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center">
            {left && <div className="-mr-[2%] mb-[-6%] w-[17%] max-w-[250px] -rotate-[8deg] md:mb-[-4%]"><Pic i={left} sizes="250px" /></div>}
            <div className="z-10 mb-[-8%] w-[20%] max-w-[290px]"><Pic i={center} sizes="290px" className="drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]" /></div>
            {right && <div className="-ml-[2%] mb-[-6%] w-[17%] max-w-[250px] rotate-[8deg] md:mb-[-4%]"><Pic i={right} sizes="250px" /></div>}
          </div>
        )}
      </section>
      )}

      <div className="page">
        <Anchored id="overview" className="page-grid gap-y-10 pt-12 md:pt-16">
          <div className="col-span-full md:col-span-5 lg:col-span-6 lg:col-start-3">
            <div className="flex items-center gap-3">
              {data.logo && <Image src={data.logo.src} alt="" width={data.logo.w} height={data.logo.h} className="h-[34px] w-auto" />}
              <h1 className="type-h1 text-black">{data.title}</h1>
            </div>
            <div className="mt-6 space-y-4">
              {data.description.map((t) => (
                <Html key={t} html={t} className="type-body-l text-[#3d3d3d] [&_b]:font-semibold [&_b]:text-black" />
              ))}
            </div>
            <a href={`#cs-${data.jump.target}`} className="mt-8 inline-flex h-[28px] items-center rounded-[14px] bg-[#3a60fe] px-[17px] font-body text-[16px] font-medium text-white">
              {data.jump.label}
            </a>
          </div>
          <div className="col-span-full space-y-6 md:col-span-3 lg:col-span-3 lg:col-start-9">
            {data.meta.map((m) => (
              <div key={m.label}>
                <p className="type-h3 mb-2 text-[#6e6e6e]">{m.label}</p>
                <div className="type-body-s text-black">
                  {m.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Anchored>

        {data.blocks.map((b, i) => (
          <Block key={i} b={b} />
        ))}
      </div>

      <NextStory current={data.slug} />
      <ContactFooter />
    </main>
  );
}
