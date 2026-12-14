import Link from "next/link";
import TypingEffect from "./_Components/Animations/TypingEffect";
import Hero from "./_Components/Hero";
import HeroSkills from "./_Components/HeroSkills";
import TestimonialItem, { TestimonialProps } from "./_Components/TestimonialItem";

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
      <section className="h-dvh relative flex items-center justify-center">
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
        <div className="absolute bottom-2 left-2 right-2 font-mono flex items-center justify-between text-sm">
          <span>System Status: online</span>
          <span>Response Time &#60; 100ms</span>
        </div>
      </section>
      <section className="py-20 px-5 bg-card/50">
        <div className="mb-16 text-center space-y-6">
          <h2 className="text-4xl text-foreground font-jakarta font-bold">Client <span className="text-primary">Testimonials</span></h2>
          <span className="text-xl">What clients say about working with me</span>
        </div>
        <div className="grid grid-cols-12 gap-5">
          {
            testimonials.map((item, index) =>
              <div key={item.from.name + index} className="col-span-12 md:col-span-4 p-5 rounded-md border border-border bg-console">
                <TestimonialItem key={item.from.name} from={item.from} feedback={item.feedback} />
              </div>
            )
          }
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
