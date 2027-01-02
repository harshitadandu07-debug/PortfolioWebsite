import Image from "next/image";
import type { Img, StoryBlock, StoryData } from "@/content/case-studies/story-types";
import HomeFooter from "@/components/layout/HomeFooter";
import Swipe from "@/components/ui/Swipe";
import NextStory from "./NextStory";
import RailSideNav from "./RailSideNav";
import HeroVideo from "./bloom/HeroVideo";
import ClipVideo from "./VideoControls";
import { AnnotatedDashboard, HpeHero, MissionMerge, ResearchFolder } from "./soakmaster/HpeVisuals";
import { type, space } from "./doodlelearning/tokens";

// Discovery Education / SoL look (blue accent, light eyebrows, grey cards), laid out as a fluid column so it works
// from phones to desktop.
const BLUE = "text-[#3a60fe]";
const eyebrow = "type-h3 text-[#6e6e6e]";
const heading = "type-h2 mt-3 text-black";
const body = "type-body-m measure text-[#3d3d3d] [&_b]:font-semibold [&_b]:text-black [&_strong]:font-semibold [&_strong]:text-black";

const Html = ({ html, className = "", as: Tag = "p" }: { html: string; className?: string; as?: "p" | "span" | "li" }) => (
  <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

function Pic({ i, className = "", sizes = "(min-width: 1056px) 1008px, 100vw" }: { i: Img; className?: string; sizes?: string }) {
  return <Image src={i.src} alt={i.alt ?? ""} width={i.w} height={i.h} sizes={sizes} className={`h-auto w-full ${className}`} draggable={false} />;
}

function Anchored({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <div id={id ? `cs-${id}` : undefined} className={`scroll-mt-[72px] ${className}`}>
      {children}
    </div>
  );
}

function Video({ src, w, h, corner }: { src?: string; w: number; h: number; corner?: string }) {
  if (src) return <ClipVideo small={w < 700} src={src} className="h-full w-full rounded-[inherit]" corner={corner} />;
  return (
    <div role="img" aria-label="Video placeholder" className="surface-gray flex h-full w-full items-center justify-center px-3 text-center type-body-xs text-[#8a8a8a]" style={{ aspectRatio: `${w}/${h}` }}>
      Video placeholder
    </div>
  );
}

function Block({ b, hpe = false }: { b: StoryBlock; hpe?: boolean }) {
  switch (b.t) {
    case "section":
      if (hpe && b.center && !b.heading && !b.body && !b.bullets) {
        return (
          <Anchored id={b.id} className={space.section}>
            <div role="separator" aria-label={b.eyebrow} className="flex items-center gap-6">
              <span aria-hidden className="h-px flex-1 bg-black/10" />
              <span className="type-body-l text-[#6e6e6e]">{b.eyebrow}</span>
              <span aria-hidden className="h-px flex-1 bg-black/10" />
            </div>
          </Anchored>
        );
      }
      // Match MysteryEd's chapter-to-first-decision gap and its generous
      // rhythm between top-level decisions. Unanchored research copy is a sub-block.
      return (
        <Anchored id={b.id} className={`${hpe ? (b.id === "dashboard" ? "mt-20 md:mt-[100px]" : b.id ? space.section : space.block) : "mt-16 md:mt-20"} ${b.center ? "text-center" : ""}`}>
          <p className={hpe ? type.eyebrow : eyebrow}>{b.eyebrow}</p>
          {b.heading && <h2 className={hpe ? `${type.heading} ${space.eyebrow}` : `${heading} ${b.accent ? BLUE : ""}`}>{b.heading}</h2>}
          {b.body && (
            <div className={hpe && b.id === "reflections" ? `${space.media} space-y-8` : `${space.text} space-y-4`}>
              {b.body.map((t) => {
                const reflection = hpe && b.id === "reflections" ? t.match(/^<b>(.*?)<\/b>\s*(.*)$/) : null;
                if (reflection) {
                  return (
                    <div key={t}>
                      <h3 className={type.subheading}>{reflection[1]}</h3>
                      <Html html={reflection[2]} className={`${type.small} mt-3 text-[#3d3d3d]`} />
                    </div>
                  );
                }
                return <Html key={t} html={t} className={hpe ? type.body : body} />;
              })}
            </div>
          )}
          {b.bullets && (
            <div className={space.text}>
              {b.bulletsLabel && <p className={`${hpe ? type.body : body} mb-2 font-medium`}>{b.bulletsLabel}</p>}
              <ul className={`${hpe ? type.body : body} list-disc space-y-2 pl-6`}>
                {b.bullets.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}
        </Anchored>
      );
    case "media":
      if (hpe && b.items[0]?.src.endsWith("/dashboard.png")) return <AnnotatedDashboard kind="dashboard" />;
      if (hpe && b.items[0]?.src.endsWith("/chips.png")) return <AnnotatedDashboard kind="chips" />;
      return (
        <figure className="mt-8 md:mt-10">
          <div className={b.card ? "grid gap-4 md:grid-cols-2" : "flex flex-col gap-6 md:gap-10"}>
            {b.items.map((i) => (
              <div key={i.src} className={`mx-auto w-full overflow-hidden rounded-[8px] ${b.card ? "surface-gray" : ""}`} style={{ maxWidth: b.card ? undefined : (b.max ?? 1008) }}>
                {/* Screens with labels drawn beside them (the capped-width exports) keep a readable size on phones. */}
                {!b.card && b.max && i.h < i.w ? <Swipe label={i.alt || "Annotated screens"} min={Math.min(680, b.max)} start="center"><Pic i={i} /></Swipe> : <Pic i={i} />}
              </div>
            ))}
          </div>
          {b.caption && <figcaption className="type-caption mt-3 text-center">{b.caption}</figcaption>}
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
      if (hpe && b.items[0]?.src.endsWith("/mission-a.png")) return <MissionMerge items={b.items} caption={b.caption} />;
      if (hpe && b.items[0]?.src.endsWith("/research-a.png")) return <ResearchFolder items={b.items} />;
      return (
        <figure className="mt-8 md:mt-10">
          <div className={`flex justify-center ${b.card ? "surface-gray px-4 py-10 md:py-16" : ""}`}>
            <div className="relative w-full" style={{ maxWidth: b.w, aspectRatio: `${b.w}/${b.h}` }}>
              {b.items.map((i) => (
                <div key={i.src} className="absolute" style={{ left: `${(i.x / b.w) * 100}%`, top: `${(i.y / b.h) * 100}%`, width: `${(i.w / b.w) * 100}%` }}>
                  <Pic i={i} sizes="300px" />
                </div>
              ))}
            </div>
          </div>
          {b.caption && <figcaption className="type-caption mt-3 text-center">{b.caption}</figcaption>}
        </figure>
      );
    case "columns": {
      // Keep the research insight visuals on the same baseline even when the text lengths differ.
      if (hpe && b.cols[0]?.id === "insights") {
        return (
          <div className={`${space.block} grid gap-12 md:grid-cols-2 md:gap-x-4 md:gap-y-10`}>
            {b.cols.map((c, ci) => (
              <Anchored key={ci} id={c.id} className="md:row-span-2 md:grid md:grid-rows-subgrid">
                <div>
                  <p className={type.eyebrow}>{c.eyebrow}</p>
                  <h3 className={`${type.subheading} ${space.eyebrow}`}>{c.heading}</h3>
                  {c.body && <Html html={c.body} className={`${type.body} ${space.text}`} />}
                </div>
                {c.image && (
                  <figure className="mt-8 md:mt-0">
                    <div className="surface-gray flex aspect-[456/368] items-center justify-center overflow-hidden">
                      <div className={ci === 0 ? "w-[86%]" : "w-[58%] overflow-hidden rounded-[4px] bg-white"}>
                        <Pic i={c.image} sizes="(min-width: 768px) 420px, 80vw" />
                      </div>
                    </div>
                    {c.caption && <Html html={c.caption} className={`type-caption ${space.caption} text-center [&_b]:font-bold`} />}
                  </figure>
                )}
              </Anchored>
            ))}
          </div>
        );
      }
      const mediaOnly = hpe && b.cols.every((c) => !c.eyebrow && !c.heading && !c.body);
      return (
        <div className={`${mediaOnly ? space.media : "mt-16 md:mt-20"} grid gap-12 md:grid-cols-2 md:gap-x-4`}>
          {b.cols.map((c, ci) => (
            <Anchored key={ci} id={c.id}>
              {c.eyebrow && <p className={eyebrow}>{c.eyebrow}</p>}
              {c.heading && <h3 className="type-body-l mt-3 font-semibold text-black">{c.heading}</h3>}
              {c.body && <Html html={c.body} className={`${body} mt-4`} />}
              {(c.image || c.video) && (
                <figure className={mediaOnly ? "" : "mt-6"}>
                  <div className={`surface-gray overflow-hidden ${hpe && c.video ? "flex aspect-[456/368] items-center justify-center" : ""}`}>
                    {c.image ? <Pic i={c.image} sizes="(min-width: 768px) 500px, 100vw" /> : <div className="flex w-full justify-center py-6"><div className={`${hpe ? "w-[min(400px,88%)]" : "w-[min(358px,90%)]"} overflow-hidden rounded-[8px]`} style={{ aspectRatio: `${c.video!.w}/${c.video!.h}` }}><Video src={c.video!.src} w={c.video!.w} h={c.video!.h} /></div></div>}
                  </div>
                  {c.caption && <Html html={c.caption} className={`type-caption ${mediaOnly ? space.caption : "mt-3"} text-center [&_b]:font-bold`} />}
                </figure>
              )}
            </Anchored>
          ))}
        </div>
      );
    }
    case "pair":
      return (
        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-x-4">
          <Anchored className="">
            <p className={eyebrow}>Post-questionnaire key insights</p>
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
          <div className="surface-gray p-5">
            <div className="flex items-start gap-3">
              <div className="w-[34%] overflow-hidden rounded-[8px]"><Pic i={b.people[0]} sizes="200px" /></div>
              <div className="flex-1 overflow-hidden rounded-[8px]"><Pic i={b.people[1]} sizes="400px" /></div>
            </div>
            <Html html={b.peopleCaption} className="type-caption mt-4 [&_b]:font-semibold [&_b]:text-[#7a4ab0]" />
          </div>
          <div className="surface-gray overflow-hidden"><Pic i={b.card} sizes="(min-width: 768px) 500px, 100vw" /></div>
        </div>
      );
    case "northstar":
      return (
        <div className="mt-16 text-center md:mt-24">
          <p className={eyebrow}>{b.eyebrow}</p>
          <p className="mx-auto type-h2 mt-4 max-w-[706px] font-medium text-[#3d3d3d]">{b.text}</p>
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
        <figure className={`${space.media} flex flex-col items-center`}>
          <div className="w-full rounded-[16px]" style={{ maxWidth: b.wide ? b.w : Math.min(b.w, 183), aspectRatio: `${b.w}/${b.h}` }}>
            <Video src={b.src} w={b.w} h={b.h} corner="bottom-2 right-2 gap-1.5 md:bottom-0 md:left-full md:right-auto md:ml-3 md:flex-col" />
          </div>
          {b.caption && <figcaption className="type-caption mt-4 text-center">{b.caption}</figcaption>}
        </figure>
      );
    case "stats":
      return (
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {b.items.map((s) => (
            <div key={s.n} className="surface-gray flex flex-col items-center justify-center px-6 py-8 text-center">
              <p className="type-metric text-[#324cd5]">{s.n}</p>
              <p className="type-body-m mt-4 font-medium text-[#393f5e]">{s.label}</p>
            </div>
          ))}
        </div>
      );
    case "note":
      return <Html html={b.body} className="type-body-m mt-12 text-black" />;
    case "slots":
      return (
        <figure className="mt-8 md:mt-10">
          <div className={`grid gap-4 ${b.items.length > 1 ? "md:grid-cols-2" : ""}`}>
            {b.items.map((i) => (
              <div
                key={i.label}
                role="img"
                aria-label={`Image placeholder: ${i.label}`}
                className="surface-gray flex w-full items-center justify-center px-6 text-center type-body-xs text-[#8a8a8a]"
                style={{ aspectRatio: `${i.w}/${i.h}` }}
              >
                <span>
                  <span className="type-h3 block">Image placeholder</span>
                  <span className="mt-1 block">{i.label}</span>
                </span>
              </div>
            ))}
          </div>
          {b.caption && <figcaption className="type-caption mt-3 text-center">{b.caption}</figcaption>}
        </figure>
      );
    case "gallery":
      return (
        <div className={`-mx-[var(--page-margin)] scroll-px-[var(--page-margin)] ${hpe ? space.section : "mt-8"} flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--page-margin)] pb-2 md:mx-0 md:px-0`}>
          {b.slides.map((s) => (
            <div key={s.src} className="surface-gray relative w-[88%] shrink-0 snap-center overflow-hidden md:w-full" style={{ aspectRatio: b.aspect ?? 1008 / 520 }}>
              <Image src={s.src} alt={s.alt ?? ""} fill sizes="(min-width: 1056px) 1008px, 88vw" className="object-cover" draggable={false} />
            </div>
          ))}
        </div>
      );
  }
}

export default function Story({ data }: { data: StoryData }) {
  const { hero } = data;
  const hpe = data.slug === "soakmaster";
  const [left, center, right] = hero.phones ?? [];
  return (
    <HomeFooter paper="white">
    <main className="bg-white">
      <RailSideNav sections={data.nav} />

      {hero.video ? (
        <section className="w-full pb-10 pt-[88px] md:pb-16 md:pt-[112px]" style={{ background: hero.gradient }}>
          <div className="cs-page relative aspect-video overflow-hidden rounded-[16px] bg-black shadow-[0_16px_48px_rgba(0,0,0,0.18)]">
            <HeroVideo src={hero.video.src} poster={hero.video.poster} label={hero.video.label} />
          </div>
        </section>
      ) : (
      <section className="relative h-[clamp(360px,46vw,640px)] w-full overflow-hidden" style={{ background: hero.gradient }}>
        {hero.image && <Image src={hero.image} alt="" fill sizes="100vw" priority className="object-cover opacity-60 mix-blend-soft-light" />}
        {hero.ui && (hpe ? <HpeHero image={hero.ui} /> : (
          <div className="absolute left-1/2 top-[16%] w-[clamp(280px,46%,654px)] -translate-x-1/2">
            <Pic i={hero.ui} sizes="654px" className="drop-shadow-[0_10px_30px_rgba(0,0,0,0.25)]" />
          </div>
        ))}
        {center && (
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center">
            {left && <div className="-mr-[2%] mb-[-6%] w-[17%] max-w-[250px] -rotate-[8deg] md:mb-[-4%]"><Pic i={left} sizes="250px" /></div>}
            <div className="z-10 mb-[-8%] w-[20%] max-w-[290px]"><Pic i={center} sizes="290px" className="drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]" /></div>
            {right && <div className="-ml-[2%] mb-[-6%] w-[17%] max-w-[250px] rotate-[8deg] md:mb-[-4%]"><Pic i={right} sizes="250px" /></div>}
          </div>
        )}
      </section>
      )}

      <div className="cs-page">
        <Anchored id="overview" className={`cs-overview ${hpe ? "pt-12 md:pt-16" : "pt-10 md:pt-12"}`}>
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              {data.logo && <Image src={data.logo.src} alt="" width={data.logo.w} height={data.logo.h} className="h-[34px] w-auto" />}
              <h1 className={hpe ? type.title : "type-h1 text-black"}>{data.title}</h1>
            </div>
            <div className={hpe ? "mt-5 space-y-4" : "mt-8 space-y-6 md:mt-12"}>
              {data.description.map((t) => (
                <Html key={t} html={t} className={hpe ? type.lead : body} />
              ))}
            </div>
            <a href={`#cs-${data.jump.target}`} className={hpe ? "mt-8 inline-flex h-10 items-center rounded-full bg-[#3a60fe] px-5 type-body-s font-semibold text-white transition-colors hover:bg-[#2d4fe0]" : "mt-8 inline-flex h-[28px] items-center rounded-[14px] bg-[#3a60fe] px-[17px] type-body-s font-medium text-white"}>
              {data.jump.label}
            </a>
          </div>
          <div className={hpe ? "space-y-6 min-w-0" : "space-y-6 min-w-0 md:pt-2"}>
            {data.meta.map((m) => (
              <div key={m.label}>
                <p className={hpe ? type.eyebrow : "type-body-m font-bold text-black"}>{m.label}</p>
                <div className={hpe ? "type-body-s mt-2 text-[#3d3d3d]" : "type-body-m mt-2 text-black"}>
                  {m.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Anchored>

        {data.blocks.map((b, i) => (
          <Block key={i} b={b} hpe={hpe} />
        ))}
      </div>

      <NextStory current={data.slug} />
    </main>
    </HomeFooter>
  );
}
