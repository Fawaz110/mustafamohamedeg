import Link from "next/link";
import TypingEffect from "./_Components/Animations/TypingEffect";
import Hero from "./_Components/Hero";
import HeroSkills from "./_Components/HeroSkills";
import TestimonialItem, { TestimonialProps } from "./_Components/Cards/TestimonialItem";
import Image from "next/image";
import H2 from "./_Components/Headlines/H2";
// const project = {
//   cover: "../public/project.png"
// }
const randomTestimonial: TestimonialProps = {
  from: {
    name: "Mustafa Mohamed",
    role: "Pharmacist"
  },
  feedback: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laborum consectetur quam similique nobis reiciendis, quod inventore, expedita blanditiis aut, modi sapiente molestias officia temporibus a debitis vitae quasi eum adipisci! Eius itaque, pariatur similique facere saepe laudantium doloribus suscipit id recusandae temporibus odio, reiciendis quos. Consectetur quo corporis praesentium debitis?"
}

export default function Home() {
  const testimonials: TestimonialProps[] = [randomTestimonial, randomTestimonial, randomTestimonial]
  return (
    <>
      <section className="min-h-dvh relative flex flex-wrap items-center justify-center">
        <div className="hero w-4xl max-sm:mx-5 mx-auto text-center">
          <div className="bg-console p-5 border border-border rounded-lg font-mono shadow-deep mb-8">
            <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
              <div className="flex items-center justify-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span>mustafa@engineer:~$</span>
            </div>
            <p className="text-lg text-left">
              <span className="text-primary">$</span>
              <span className="text-foreground">echo "<TypingEffect moreClasses="text-green-500" text="Hi, I'm Mustafa Mohamed" />"</span>
            </p>
          </div>
          <Hero />
          <HeroSkills />
        </div>
        <div className="w-full px-2 font-mono flex items-center justify-between text-sm max-sm:text-xs">
          <span>System Status: online</span>
          <span>Response Time &#60; 100ms</span>
        </div>
      </section>
      <section>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center py-20">
          <div className="order-2 md:order-1">
            <figure className="rounded-lg overflow-hidden border border-border group/image shadow-md shadow-transparent duration-200 hover:shadow-primary">
              <img className="w-full group-hover/image:scale-105 duration-200 aspect-3/4" loading="lazy" src="/me-1.webp" alt="Mustafa Mohamed Portrait" />
            </figure>
          </div>
          <div className="order-1 md:order-2 space-y-5">
            <H2 title="Build digital infrastructure" />
            <p className="text-lg text-balance">Rising Software engineer with {(new Date()).getFullYear() - 2024}+ years of experience architecting and leading the development of scalable backend systems. I focus on system design, performance optimization, and clean architecture, with deep expertise in .Net, API design, and data intensive applications. I build production-ready platforms from high-growth startups to complex SaaS systems designed to scale, evolve, and support real business impact.</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-primary/10 text-primary px-3 py-1 border border-border rounded-md cursor-default">Saas</span>
              <span className="bg-primary/10 text-primary px-3 py-1 border border-border rounded-md cursor-default">EdTech</span>
              <span className="bg-primary/10 text-primary px-3 py-1 border border-border rounded-md cursor-default">FinTech</span>
              {/* <span className="bg-primary/10 text-primary px-3 py-1 border border-border rounded-md cursor-default">AI Integration</span> */}
            </div>
            <Link href="/about" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-mono font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 btn-terminal group">
              <span>Learn more about me</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>
      <section className="py-20 px-5 bg-card/50">
        <div className="mb-16 text-center space-y-6">
          <h2 className="text-4xl text-foreground font-jakarta font-bold">Featured <span className="text-primary">Projects</span></h2>
          <span className="text-xl">Scalable backend solutions that power modern applications</span>
        </div>
        <div className="grid grid-cols-12 gap-5 mb-5">
          <div className="col-span-12 md:col-span-4 overflow-hidden rounded-lg border border-border bg-console group/card hover:border-primary hover:shadow-primary duration-200">
            <figure className="mb-5">
              <Image
                src="/project.png"
                alt="project title"
                width={200}
                height={200}
                className="w-full object-cover aspect-video group-hover/card:scale-110 duration-200"
              />
            </figure>
            <div className="content px-3 pb-3">
              <span className="inline-block text-primary font-mono text-sm mb-2">E-Commerce</span>
              <h3 className="mb-3 font-semibold font-jakarta text-xl text-foreground line-clamp-1">Fare7a Store</h3>
              <p className="line-clamp-2 mb-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, voluptatum.</p>
              <div className="flex gap-2 items-center flex-wrap mb-3">
                <span className="py-1 px-2 border border-border text-xs rounded-sm bg-card/40">Angular</span>
                <span className="py-1 px-2 border border-border text-xs rounded-sm bg-card/40">.Net</span>
                <span className="py-1 px-2 border border-border text-xs rounded-sm bg-card/40">SQL Server</span>
              </div>
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-border border-input bg-background h-10 px-4 py-2 w-full group-hover/card:text-primary-foreground group-hover/card:bg-primary group-hover:text-primary-foreground transition-colors">
                <span>View all projects</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon h-4 w-4">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <Link href="/projects" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium font-mono cursor-pointer duration-200 ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8 btn-terminal group">
            <span>View all projects</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon h-4 w-4">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
      <section className="py-20 px-5 bg-card/50">
        <div className="mb-16 text-center space-y-6">
          <h2 className="text-4xl text-foreground font-jakarta font-bold">Client <span className="text-primary">Testimonials</span></h2>
          <span className="text-xl">What clients say about working with me</span>
        </div>
        <div className="grid grid-cols-12 gap-5 mb-5">
          {
            testimonials.map((item, index) =>
              <div key={item.from.name + index} className="col-span-12 md:col-span-4 p-5 rounded-md border border-border bg-console">
                <TestimonialItem key={item.from.name} from={item.from} feedback={item.feedback} />
              </div>
            )
          }
        </div>
        <div className="flex justify-center">
          <Link href="/testimonials" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium font-mono cursor-pointer duration-200 ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8 btn-terminal group">
            <span>View all testimonials</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon h-4 w-4">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
      <section className="py-20 px-5">
        <div className="flex items-center justify-center max-sm:px-5">
          <div className="max-w-3xl max-sm:w-full text-center border border-border rounded-lg p-12 shadow-deep">
            <h2 className="text-3xl font-cairo font-bold mb-4 text-foreground font-jakarta">Let's Build Something <span className="text-primary">Smart</span></h2>
            <p className="text-xl text-p mb-8 max-w-2xl mx-auto text-pretty">Ready to transform your backend vision into a scalable, maintainable reality? Let's discuss your project and create something extraordinary together.</p>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium font-mono duration-200 ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8 btn-terminal group">
                <span>Start a conversation</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon w-4 h-4">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-border bg-background hover:bg-accent-blue h-11 rounded-md px-8">
                View my work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
