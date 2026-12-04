import { ExternalLink } from 'lucide-react'
import Headshot from '../components/Headshot'
import SiteNav from '../components/SiteNav'
import Recommendations from '../components/Recommendations'
import skills from '../content/skills.json'

type Chapter = {
    title: string
    paragraphs: string[]
    liveWork?: {
        label: string
        url: string
    }
}

const chapters: Chapter[] = [
    {
        title: 'Learning to solve the right problem',
        paragraphs: [
            'I started in UX in 2012, figuring out why people abandoned onboarding flows and what it would take to help them succeed. That taught me to look beyond the interface and ask what people were actually trying to accomplish.',
            'At Fringe I used interviews, usability tests, and experiments to see where people got stuck finding products and checking out.',
        ],
    },
    {
        title: 'From designing to building',
        paragraphs: [
            'I taught myself to code because I kept seeing thoughtful design decisions get lost during implementation. Engineering gave me the ability to carry those details into production—and eventually to build the components and design systems that helped other engineers do the same.',
            'I’ve often thought of myself as a Rosetta Stone between design and engineering. I like working out how an interaction should feel and how it should behave when data is slow to arrive or a request fails.',
            'At Dito I designed and built interfaces for KFC and Northrop Grumman. At CapCenter I took the mortgage application from design through frontend implementation. At Fringe I built a shared React library with Storybook documentation, and component development time dropped by about 40%.',
        ],
        liveWork: {
            label: 'View the live KFC store locator',
            url: 'https://locations.kfc.com/search?r=20',
        },
    },
    {
        title: 'Owning more of the process',
        paragraphs: [
            "Over time, I found I enjoyed the conversations around what to build just as much as building it. At Clarvos, I led engineers through a transition to full-stack ownership while continuing to be the team's go-to for UI patterns and design-system decisions. I loved helping define MVPs, working through tradeoffs, and learning from what happened after launch.",
            'As Engineering Manager and Full-Stack Tech Lead, I also built tools that tied session replays to production errors. In Creative Studio, I helped connect streaming chat to AI-generated media. I liked figuring out how to show what was still running, when we needed input, and what people could change or retry.',
        ],
    },
]

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-310 px-page-gutter pb-12.5">
            <SiteNav />
            <main
                id="main"
                className="pt-[clamp(2.5rem,7vw,6rem)] pb-7"
            >
                <section
                    aria-labelledby="about-title"
                    className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,.62fr)] md:gap-12"
                >
                    <div>
                        <h1
                            id="about-title"
                            className="m-0 text-[clamp(3.25rem,8.5vw,7.75rem)] leading-[.86] font-extrabold tracking-[-.08em] text-violet motion-safe:headline-shimmer"
                        >
                            I’m David.
                        </h1>
                        <p className="mt-6 mb-0 max-w-[30ch] text-about-lede leading-tight tracking-tight">
                            I'm a senior software engineer with 13+ years of
                            experience across product design, frontend and
                            full-stack engineering, and technical leadership. Of
                            all the work I've done, UI engineering is still my
                            favorite.
                        </p>
                        <p className="mt-4 mb-0 max-w-[48ch] text-muted">
                            I've always loved that good UI engineering can make
                            life easier for two people at once: the person using
                            the software and the engineer building it. Getting
                            both sides right is incredibly satisfying.
                        </p>
                        <p className="mt-4 mb-0 max-w-[48ch] text-muted">
                            My north star has always been simple: 'Make it
                            impossible to build the wrong thing.' That means
                            helping teams figure out what actually needs
                            building, then creating the components, patterns,
                            and tooling that make it easier to build well.
                        </p>
                        <ul className="mt-6 mb-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-sm">
                            <li>
                                <a href="/download/David-A-George-Resume.pdf">
                                    PDF résumé
                                </a>
                            </li>
                            <li>
                                <a href="/download/David-A-George-Resume.docx">
                                    DOCX résumé
                                </a>
                            </li>
                            <li>
                                <a href="https://github.com/DG-Product-Design">
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a href="mailto:dav.a.george@gmail.com">
                                    Get in touch
                                </a>
                            </li>
                        </ul>
                    </div>
                    <Headshot />
                </section>
                <section
                    aria-labelledby="career-path"
                    className="mt-[clamp(3.5rem,9vw,7rem)]"
                >
                    <h2
                        id="career-path"
                        className="m-0 text-section-title leading-tight tracking-tight"
                    >
                        How I got here
                    </h2>
                    <ol className="m-0 mt-5 grid list-none gap-5 p-0 md:grid-cols-3 md:gap-7">
                        {chapters.map(
                            ({ title, paragraphs, liveWork }, index) => (
                                <li
                                    key={title}
                                    className="border-t border-solid border-rule pt-4"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="text-sm font-semibold text-violet"
                                    >
                                        0{index + 1}
                                    </span>
                                    <h3 className="my-2 text-xl tracking-tight">
                                        {title}
                                    </h3>
                                    <div className="grid max-w-[55ch] gap-3 text-muted">
                                        {paragraphs.map((paragraph) => (
                                            <p
                                                key={paragraph}
                                                className="m-0"
                                            >
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>
                                    {liveWork && (
                                        <a
                                            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-violet"
                                            href={liveWork.url}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            {liveWork.label}
                                            <span className="sr-only">
                                                {' '}
                                                (opens in a new tab)
                                            </span>
                                            <ExternalLink
                                                aria-hidden="true"
                                                className="size-4"
                                            />
                                        </a>
                                    )}
                                </li>
                            )
                        )}
                    </ol>
                    <p className="mt-6 mb-0 max-w-prose text-muted">
                        I’m looking for hands-on work where I can own the
                        interface, work closely with design and product, and
                        contribute to the architecture. That might be in UI,
                        frontend, software, product, or design engineering, or
                        as a technical lead who still builds.
                    </p>
                </section>
                <Recommendations className="mt-24" />
                <section
                    aria-labelledby="skills"
                    className="mt-16"
                >
                    <h2
                        id="skills"
                        className="m-0 text-section-title leading-tight tracking-tight"
                    >
                        Skills
                    </h2>
                    <dl className="mt-5 grid gap-x-10 gap-y-5 md:grid-cols-2">
                        {skills.map(({ category, skills }) => (
                            <div
                                key={category}
                                className="border-t border-solid border-rule pt-4"
                            >
                                <dt className="font-semibold">{category}</dt>
                                <dd className="mt-1 ml-0 text-muted">
                                    {skills}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>
            </main>
        </div>
    )
}
