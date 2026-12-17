import H1 from "@/app/_Components/Headlines/H1";
import H2 from "@/app/_Components/Headlines/H2";

export default function ContactPage() {
  return (
    <>
      <div className="min-h-dvh relative text-center pt-20 px-5 max-w-4xl mx-auto">
        <H1 title="Keep in touch" />
        <p className="text-xl mb-6">Ready to discuss your next backend project? Let's build something extraordinary together.</p>
        <div className="flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-xml preview-icon h-8 w-8 text-primary">
            <path d="m18 16 4-4-4-4" />
            <path d="m6 8-4 4 4 4" />
            <path d="m14.5 4-5 16" />
          </svg>
        </div>
        <div className="text-start mb-20">
          <h2 className="text-2xl font-bold font-jakarta text-foreground mb-6">Let's connect</h2>
          <p className="mb-6">I'm always excited to discuss new projects and opportunities. Whether you need a scalable API, database optimization, or a complete backend solution, I'm here to help bring your vision to life.</p>
          <div className="space-y-6">
            <a href="mailto:mustafa.mohamed.egy@gmail.com" target="_blank" className="flex item-center gap-4 p-4 rounded-lg border border-border bg-card group/card duration-200 hover:shadow-md hover:shadow-yellow-500/50">
              <div className="min-w-12 size-12 rounded-md bg-primary/10 group-hover/card:bg-primary duration-200 flex items-center justify-center">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="text-foreground group-hover/card:text-primary-foreground duration-200 w-6 h-6">
                  <title>Email</title>
                  <path fill="currentColor" d="M15.61 12c0 1.99-1.62 3.61-3.61 3.61-1.99 0-3.61-1.62-3.61-3.61 0-1.99 1.62-3.61 3.61-3.61 1.99 0 3.61 1.62 3.61 3.61M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12c2.424 0 4.761-.722 6.76-2.087l.034-.024-1.617-1.879-.027.017A9.494 9.494 0 0 1 12 21.54c-5.26 0-9.54-4.28-9.54-9.54 0-5.26 4.28-9.54 9.54-9.54 5.26 0 9.54 4.28 9.54 9.54a9.63 9.63 0 0 1-.225 2.05c-.301 1.239-1.169 1.618-1.82 1.568-.654-.053-1.42-.52-1.426-1.661V12A6.076 6.076 0 0 0 12 5.93 6.076 6.076 0 0 0 5.93 12 6.076 6.076 0 0 0 12 18.07a6.02 6.02 0 0 0 4.3-1.792 3.9 3.9 0 0 0 3.32 1.805c.874 0 1.74-.292 2.437-.821.719-.547 1.256-1.336 1.553-2.285.047-.154.135-.504.135-.507l.002-.013c.175-.76.253-1.52.253-2.457 0-6.617-5.383-12-12-12" />
                </svg>
              </div>
              <div className="content">
                <h3 className="font-semibold text-foreground">Email</h3>
                <span>mustafa.mohamed.egy@gmail.com</span>
              </div>
            </a>
            <a href="https://t.me/fawa_z_1" target="_blank" className="flex item-center gap-4 p-4 rounded-lg border border-border bg-card group/card duration-200 hover:shadow-md hover:shadow-yellow-500/50">
              <div className="min-w-12 size-12 rounded-md bg-primary/10 group-hover/card:bg-primary duration-200 flex items-center justify-center text-foreground group-hover/card:text-primary-foreground">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 duration-200">
                  <title>Telegram</title>
                  <path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </div>
              <div className="content">
                <h3 className="font-semibold text-foreground">Telegram</h3>
                <span>@Fawa_z_1</span>
              </div>
            </a>
            <a href="https://wa.me/message/T7W2PQBVL6VYK1?src=qr" target="_blank" className="flex item-center gap-4 p-4 rounded-lg border border-border bg-card group/card duration-200 hover:shadow-md hover:shadow-yellow-500/50">
              <div className="min-w-12 size-12 rounded-md bg-primary/10 group-hover/card:bg-primary duration-200 flex items-center justify-center text-foreground group-hover/card:text-primary-foreground">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720" className="h-6 w-6 text-foreground group-hover/card:text-primary-foreground">
                  <title>WhatsApp</title>
                  <path fill="currentColor" d="M360 0C161.18 0 0 161.18 0 360c0 65.41 17.45 126.75 47.94 179.61L0 720l187.02-44.21C238.36 703.97 297.3 720 360 720c198.82 0 360-161.18 360-360S558.82 0 360 0m0 655.52c-60.17 0-116.13-17.98-162.82-48.87L86.69 634.79l30.99-105.61c-33.53-47.93-53.2-106.26-53.2-169.19C64.48 196.78 196.79 64.47 360 64.47s295.52 132.31 295.52 295.52S523.21 655.51 360 655.51Z" />
                  <path fill="currentColor" d="m444.35 407.52 87.1 41.06c4 1.88 6.56 5.94 6.2 10.34-.94 11.46-5.54 34.43-26.13 55.02-58.12 58.12-162.49-7.64-166.74-10.18-25.67-13.79-50.06-32.24-73.19-55.36-23.12-23.12-41.58-47.52-55.37-73.19-2.55-4.24-68.31-108.61-10.18-166.74 20.59-20.59 43.56-25.19 55.02-26.13 4.41-.36 8.46 2.2 10.34 6.2l41.07 87.1c1.94 4.12 1.09 9.02-2.13 12.24l-30.61 30.61c-6.62 6.62-8.56 16.93-4 25.11 11.17 20.03 26.19 39.32 43.59 57.07 17.75 17.4 37.04 32.43 57.07 43.59 8.18 4.56 18.48 2.62 25.11-4l30.61-30.61c3.22-3.22 8.12-4.08 12.24-2.13" className="cls-1" />
                </svg>
              </div>
              <div className="content">
                <h3 className="font-semibold text-foreground">Whatsapp</h3>
                <span>@1fa_waz</span>
              </div>
            </a>
            <div className="space-y-4">
              <h5 className="font-jakarta">Find me online</h5>
              <div className="flex items-center gap-4">
                <a href="https://github.com/Fawaz110" target="_blank" className="icon flex items-center justify-center min-w-12 size-12 bg-card text-foreground border border-border rounded-md hover:bg-primary hover:text-primary-foreground duration-200">
                  <svg viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                    <path fillRule="evenodd" clipRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" transform="scale(64)" fill="currentColor" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/mustafa-mohamed-76b0b9239/" target="_blank" className="icon flex items-center justify-center min-w-12 size-12 bg-card text-foreground border border-border rounded-md hover:bg-primary hover:text-primary-foreground duration-200">
                  <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" viewBox="0 0 256 256" className="w-6 h-6">
                    <path d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16ZM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453" fill="currentColor" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <H2 title="Frequently Asked Questions" />
          <div className="grid grid-cols-12 gap-5 pb-20">
            <div className="col-span-12 md:col-span-6 bg-card border border-border rounded-lg p-4 text-start space-y-4">
              <h3 className="font-semibold text-primary font-jakarta">What's your typical project timeline?</h3>
              <p className="text-sm font-mono">Most backend projects take 2-8 weeks depending on complexity. I provide detailed timelines during our initial consultation.</p>
            </div>
            <div className="col-span-12 md:col-span-6 bg-card border border-border rounded-lg p-4 text-start space-y-4">
              <h3 className="font-semibold text-primary font-jakarta">What technologies do you specialize in?</h3>
              <p className="text-sm font-mono">I primarily work with Angular and .Net Core, but also have experience with React.js, Next.js, and various databases and cloud platforms.</p>
            </div>
            <div className="col-span-12 md:col-span-6 bg-card border border-border rounded-lg p-4 text-start space-y-4">
              <h3 className="font-semibold text-primary font-jakarta">Do you provide ongoing maintenance?</h3>
              <p className="text-sm font-mono">Yes, I offer maintenance packages for projects I've built, including updates, monitoring, and feature additions.</p>
            </div>
            <div className="col-span-12 md:col-span-6 bg-card border border-border rounded-lg p-4 text-start space-y-4">
              <h3 className="font-semibold text-primary font-jakarta">Do you work with international clients?</h3>
              <p className="text-sm font-mono">Absolutely! I work with clients worldwide and am comfortable with different time zones and communication preferences.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
