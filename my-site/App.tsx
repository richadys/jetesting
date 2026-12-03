import { useState } from 'react'

const PHONES = ['0302409919', '0242530083']
const EMAIL = 'jepowerbuildersconstruction99@gmail.com'
const ADDRESS = 'P.O. Box Nii Okaiman, Main Street, Tabora, Greater Accra'
const WHATSAPP = 'https://wa.me/233242530083'

const NAV = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

const SERVICES = [
  { title: 'Building construction', text: 'Residential, commercial and institutional buildings, from foundation to finishing.' },
  { title: 'Civil and structural engineering', text: 'Sound structural design and civil works built to last and to code.' },
  { title: 'Project management', text: 'We plan, schedule and supervise so your project stays on time and on budget.' },
  { title: 'Renovation and maintenance', text: 'Upgrades, repairs and regular upkeep that keep your property in good shape.' },
  { title: 'General construction works', text: 'Fencing, drainage, paving, roofing and other works your site needs.' },
]

const PROJECTS = [
  { src: '/images/project-1.jpg', name: 'Project one' },
  { src: '/images/project-2.jpg', name: 'Project two' },
  { src: '/images/project-3.jpg', name: 'Project three' },
  { src: '/images/project-4.jpg', name: 'Project four' },
  { src: '/images/project-5.jpg', name: 'Project five' },
  { src: '/images/project-6.jpg', name: 'Project six' },
]

/** Shows the photo at `src`; until you add the file, a labelled placeholder appears. */
function Photo({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  const [missing, setMissing] = useState(false)
  if (missing) {
    return (
      <div className={`grid place-items-center bg-orange-100 text-orange-700 text-sm ${className}`}>
        <span className="px-3 text-center">
          Add photo: <code className="font-mono">public{src}</code>
        </span>
      </div>
    )
  }
  return <img src={src} alt={label} onError={() => setMissing(true)} className={`object-cover ${className}`} />
}

function Logo({ light = false }: { light?: boolean }) {
  const [missing, setMissing] = useState(false)
  return (
    <a href="#top" className="flex items-center gap-3">
      {!missing && (
        <img src="/logo.png" alt="JE Power Builders logo" onError={() => setMissing(true)} className="h-11 w-auto" />
      )}
      {missing && (
        <span className="grid h-11 w-11 place-items-center rounded-sm bg-orange-500 font-display text-2xl font-extrabold text-white">
          JE
        </span>
      )}
      <span className={`font-display text-xl font-bold leading-none ${light ? 'text-white' : 'text-stone-900'}`}>
        JE Power Builders
        <span className="block text-xs font-medium tracking-wide opacity-70">Construction Limited</span>
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="font-medium text-stone-700 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-500">
              {label}
            </a>
          ))}
          <a href={`tel:${PHONES[0]}`} className="rounded-sm bg-orange-500 px-5 py-2.5 font-semibold text-white hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
            Call us
          </a>
        </nav>
        <button
          className="rounded-sm border border-stone-300 px-3 py-2 font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-stone-200 bg-white px-5 pb-4 md:hidden" aria-label="Mobile">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-stone-100 py-3 font-medium text-stone-800">
              {label}
            </a>
          ))}
          <a href={`tel:${PHONES[0]}`} className="mt-4 block rounded-sm bg-orange-500 py-3 text-center font-semibold text-white">
            Call us
          </a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      {/* blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(#fed7aa 1px, transparent 1px), linear-gradient(90deg, #fed7aa 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
        <div>
          <h1 className="font-display text-5xl font-extrabold leading-[0.95] text-stone-900 sm:text-7xl">
            We build with passion, power and integrity.
          </h1>
          <p className="mt-6 max-w-md text-lg text-stone-700">
            JE Power Builders Construction Limited delivers buildings, civil works and renovations across Greater Accra.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-sm bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
              Request a quote
            </a>
            <a href="#projects" className="rounded-sm border-2 border-stone-900 px-6 py-3 font-semibold text-stone-900 hover:bg-stone-900 hover:text-white">
              See our work
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -bottom-4 -left-4 h-full w-full bg-orange-500" aria-hidden="true" />
          <Photo src="/images/hero.jpg" label="JE Power Builders at work" className="relative aspect-[4/5] w-full" />
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-stone-900 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
        <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          A construction company that stands behind its work.
        </h2>
        <div className="space-y-4 text-lg text-stone-300">
          <p>
            JE Power Builders Construction Limited is based in Tabora, Greater Accra. We take on building, civil and
            structural projects for homeowners, businesses and institutions.
          </p>
          <p>
            Passion drives the quality of our craft. Power is the strength of our team and our structures. Integrity
            means we price honestly, communicate clearly and finish what we start.
          </p>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="font-display text-4xl font-extrabold text-stone-900 sm:text-5xl">What we do</h2>
        <ul className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
          {SERVICES.map((s) => (
            <li key={s.title} className="grid gap-2 py-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
              <h3 className="border-l-4 border-orange-500 pl-4 font-display text-2xl font-bold text-stone-900">{s.title}</h3>
              <p className="text-stone-700">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="bg-orange-50">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="font-display text-4xl font-extrabold text-stone-900 sm:text-5xl">Our projects</h2>
        <p className="mt-3 max-w-lg text-stone-700">A selection of work we have completed.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <figure key={p.src}>
              <Photo src={p.src} label={p.name} className="aspect-[4/3] w-full" />
              <figcaption className="mt-2 font-medium text-stone-800">{p.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const body = `Name: ${d.get('name')}\nPhone: ${d.get('phone')}\n\n${d.get('message')}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry from ' + d.get('name'))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const field = 'mt-1 w-full rounded-sm border border-stone-300 bg-white px-3 py-2.5 focus:border-orange-500 focus:outline-2 focus:outline-orange-500'
  return (
    <section id="contact" className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:py-20">
        <div>
          <h2 className="font-display text-4xl font-extrabold text-stone-900 sm:text-5xl">Tell us about your project</h2>
          <dl className="mt-8 space-y-5 text-stone-800">
            <div>
              <dt className="font-semibold">Phone</dt>
              <dd className="flex flex-wrap gap-x-5">
                {PHONES.map((p) => (
                  <a key={p} href={`tel:${p}`} className="text-lg hover:text-orange-600">{p}</a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Email</dt>
              <dd><a href={`mailto:${EMAIL}`} className="break-all hover:text-orange-600">{EMAIL}</a></dd>
            </div>
            <div>
              <dt className="font-semibold">Address</dt>
              <dd>{ADDRESS}</dd>
            </div>
          </dl>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-sm bg-stone-900 px-6 py-3 font-semibold text-white hover:bg-stone-700">
            Chat on WhatsApp
          </a>
        </div>
        <form onSubmit={submit} className="space-y-4 border-t-4 border-orange-500 bg-orange-50 p-6">
          <label className="block font-medium">
            Your name
            <input name="name" required className={field} />
          </label>
          <label className="block font-medium">
            Phone number
            <input name="phone" type="tel" required className={field} />
          </label>
          <label className="block font-medium">
            Project details
            <textarea name="message" required rows={5} className={field} />
          </label>
          <button type="submit" className="w-full rounded-sm bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
            Send enquiry
          </button>
          {sent && <p role="status" className="text-sm text-stone-700">Your email app should open with the message ready to send.</p>}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between">
        <Logo light />
        <p className="text-sm">&copy; {new Date().getFullYear()} JE Power Builders Construction Limited. We build with passion, power and integrity.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="font-body text-stone-900 antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
