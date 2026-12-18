import H1 from "@/app/_Components/Headlines/H1";
import H2 from "@/app/_Components/Headlines/H2";
import H3 from "@/app/_Components/Headlines/H3";
import SkillRow from "@/app/_Components/SkillRow";

export default function TechStach() {
  return (
    <>
      <div className="min-h-dvh relative text-center pt-20 px-5 max-w-6xl mx-auto">
        <H1 title="Tech stack" />
        <p className="text-xl mb-6">The tools and technologies I use to build scalable, maintainable backend solutions.</p>
        <div className="flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-xml preview-icon h-8 w-8 text-primary">
            <path d="m18 16 4-4-4-4" />
            <path d="m6 8-4 4 4 4" />
            <path d="m14.5 4-5 16" />
          </svg>
        </div>
        <H2 title="Core technologies" />
        <div className="text-start mb-20">
          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-12 md:col-span-6 lg:col-span-3 cursor-default bg-card rounded-lg border border-border p-5 shadow-primary duration-200 hover:shadow-md">
              <div className="flex flex-col flex-wrap items-center justify-center mb-4">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-primary mb-3">
                  <title>Angular</title>
                  <path fill="currentColor" d="M16.712 17.711H7.288l-1.204 2.916L12 24l5.916-3.373-1.204-2.916ZM14.692 0l7.832 16.855.814-12.856L14.692 0ZM9.308 0 .662 3.999l.814 12.856L9.308 0Zm-.405 13.93h6.198L12 6.396 8.903 13.93Z" />
                </svg>
                <h3 className="text-xl text-foreground font-semibold font-jakarta">Angular</h3>
                <span className="text-sm font-mono text-primary">Framework</span>
              </div>
              <p className="text-sm text-pretty">My go-to framework for building robust, scalable web applications. Expert in state-management & API Fetch, and building secure-minded applications.</p>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-3 cursor-default bg-card rounded-lg border border-border p-5 shadow-primary duration-200 hover:shadow-md">
              <div className="flex flex-col flex-wrap items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-12 h-12 text-primary mb-3">
                  <path fill="currentColor" d="M61.195 0h4.953c12.918.535 25.688 4.89 36.043 12.676 9.809 7.289 17.473 17.437 21.727 28.906 2.441 6.387 3.664 13.18 4.082 19.992v4.211c-.414 11.293-3.664 22.52-9.73 32.082-6.801 10.895-16.922 19.73-28.727 24.828A64.399 64.399 0 0165.082 128h-2.144c-11.735-.191-23.41-3.66-33.297-9.992-11.196-7.113-20.114-17.785-25.028-30.117C1.891 81.19.441 74.02 0 66.812v-4.957c.504-14.39 5.953-28.609 15.41-39.496C23.168 13.31 33.5 6.48 44.887 2.937 50.172 1.27 55.676.41 61.195 0M25.191 37.523c-.03 12.153-.011 24.305-.011 36.454 1.43.011 2.86.011 4.293.011-.075-10.433.101-20.863-.106-31.293.48.907.918 1.84 1.465 2.707C37.035 54.91 43.105 64.5 49.309 74c1.738-.023 3.476-.023 5.214.004-.003-12.16-.007-24.32.004-36.48a308.076 308.076 0 00-4.25-.012c.075 10.32-.136 20.64.125 30.949-6.507-10.352-13.101-20.645-19.695-30.945a370.85 370.85 0 00-5.516.007m38.844-.011c-.129 12.16-.004 24.32-.047 36.476 6.469-.015 12.938.024 19.41-.02a83.36 83.36 0 01.024-3.952c-5.012-.016-10.027.007-15.043-.02-.074-4.21-.004-8.426-.04-12.637 4.395-.078 8.79.012 13.18-.047-.011-1.277-.011-2.554-.019-3.832-4.387.141-8.773-.054-13.164.012.012-4.023.02-8.05.02-12.078 4.699 0 9.398-.02 14.093.012-.008-1.301 0-2.606.016-3.906-6.145-.016-12.29-.008-18.43-.008m22.602.054c.004 1.266.004 2.528.008 3.79 3.488-.04 6.972.109 10.46.035-.023 10.863.004 21.718-.011 32.574 1.46.043 2.93.035 4.39-.09-.12-5.992.118-11.988-.156-17.977.067-2.699-.07-5.394.117-8.09.106-2.14-.277-4.277-.035-6.417 3.516.047 7.035.015 10.55.015a59.774 59.774 0 01.075-3.832c-8.469-.105-16.937-.094-25.398-.008M13.55 69.094c-1.977.91-2.106 4.023-.149 5.027 1.72 1.18 4.305-.371 4.227-2.41.133-2.004-2.29-3.688-4.078-2.617m29.23 15.289c-4.277 3.469-4.226 11.195.5 14.25 2.668 1.695 6.102 1.344 8.922.215.012-.621.027-1.239.05-1.86-2.671 1.395-6.41 1.68-8.675-.61-2.965-3.237-2.297-9.269 1.613-11.476 2.211-1.164 4.907-.824 7.086.239-.007-.66-.004-1.32 0-1.98-3.097-1.099-6.922-1.04-9.496 1.222m17.207 2.71c-1.89.22-3.758 1.22-4.633 2.966-1.253 2.496-1.109 5.867.864 7.96 2.035 2.297 5.945 2.32 8.18.297 2.425-2.308 2.699-6.468.757-9.164-1.148-1.629-3.273-2.183-5.168-2.058m17.887 2.722c-1.66 2.883-1.332 7.25 1.598 9.211 2.183 1.22 4.933.832 7.074-.308-.004-.617.004-1.235.031-1.848-1.687 1.07-3.937 1.856-5.812.777-1.309-.722-1.704-2.257-1.914-3.625 2.875-.039 5.746-.082 8.625-.074-.075-1.828-.118-3.894-1.45-5.308-2.199-2.43-6.644-1.657-8.152 1.175m-8.414-2.336v12.008c.652 0 1.312 0 1.973.004.023-2.195-.04-4.394.023-6.594.016-1.27.527-2.558 1.484-3.414.801-.605 1.883-.27 2.801-.246-.012-.636-.02-1.27-.023-1.902-1.793-.398-3.336.652-4.242 2.117-.02-.633-.04-1.266-.051-1.894-.656-.024-1.313-.051-1.965-.079zm0 0" />
                  <path fill="currentColor" d="M58.758 89.223c1.652-.805 4.023-.41 4.945 1.3 1.05 1.887 1.027 4.383-.137 6.211-1.52 2.286-5.527 1.786-6.523-.742-1.008-2.258-.617-5.484 1.715-6.77zm0 0M79.04 92.414c.046-1.574 1.144-3.137 2.726-3.48.976-.164 2.097.007 2.773.793.672.714.813 1.714.98 2.64-2.16.012-4.32-.031-6.48.047zm0 0" />
                </svg>
                <h3 className="text-xl text-foreground font-semibold font-jakarta">.Net Core</h3>
                <span className="text-sm font-mono text-primary">Framework</span>
              </div>
              <p className="text-sm text-pretty">My preferred technology for developing secure, scalable, and maintainable backend solutions. Specialized in C#, ASP.NET Core, RESTful APIs, and Entity Framework Core, with a focus on clean architecture and performance.</p>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-3 cursor-default bg-card rounded-lg border border-border p-5 shadow-primary duration-200 hover:shadow-md">
              <div className="flex flex-col flex-wrap items-center justify-center mb-4">
                <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary mb-3">
                  <path fill="currentColor" d="M23.084 11.277c-1.633-2.449-1.986-5.722-2.063-7.067-4.148.897-8.269 2.506-8.031 3.691.03.149.218.328.53.502l-.488.873c-.596-.334-.931-.719-1.022-1.179-.269-1.341 1.25-2.554 4.642-3.709a42.152 42.152 0 0 1 4.751-1.279l.597-.12V3.6c0 .042.026 4.288 1.916 7.123l-.832.554zM24.751 43H24.5c-8.192 0-17.309-2.573-18.386-6.879-.657-2.63 1.492-5.536 6.214-8.401l.52.854c-4.249 2.579-6.296 5.172-5.763 7.305.935 3.738 9.575 6.068 17.153 6.12.901-1.347 5.742-9.26 2.979-19.873l.967-.252c3.149 12.092-3.218 20.837-3.282 20.924l-.151.202z" />
                  <path fill="currentColor" d="M9.931 39.306c-.539 0-.806-.059-.85-.07a.498.498 0 0 1-.233-.84c.072-.072 7.197-7.208 8.159-12.978l.986.164c-.827 4.964-5.715 10.623-7.656 12.707 1.939-.111 6.835-1.019 16.234-6.28-7.335-.804-8.495-6.676-8.507-6.739l.983-.181c.047.246 1.226 6.011 9.244 6.011h.008a.5.5 0 0 1 .251.933c-11.235 6.509-16.683 7.272-18.619 7.273z" />
                  <path fill="currentColor" d="M14.524 41.7a.499.499 0 0 1-.291-.907c.034-.025 1.813-1.338 3.706-4.228a19.896 19.896 0 0 1-2.196-1.137c-.888-.533-1.559-1.105-2.06-1.691-2.57.678-4.942.946-7.025.769l.084-.996c1.876.159 4.009-.063 6.321-.64-1.573-2.688-.129-5.356-.109-5.392l.874.487c-.067.122-1.265 2.37.249 4.633 2.201-.632 4.549-1.567 6.979-2.782a32.189 32.189 0 0 0 1.225-6.276.501.501 0 0 1 .706-.406c.032.015 3.264 1.491 5.604 2.454a.5.5 0 0 1 .091.876 62.494 62.494 0 0 1-6.778 4.042 27.19 27.19 0 0 1-2.459 5.591c3.702 1.383 6.915 1.404 6.956 1.404a.5.5 0 0 1 .243.938c-4.54 2.522-11.767 3.232-12.072 3.261h-.048zm4.385-4.733c-1.04 1.614-2.062 2.773-2.826 3.53 1.998-.294 5.501-.938 8.408-2.139a23.733 23.733 0 0 1-5.582-1.391zm-4.142-3.536c.393.392.883.775 1.49 1.14.736.442 1.483.817 2.22 1.135a26.116 26.116 0 0 0 2.142-4.568c-2.021.962-3.983 1.73-5.852 2.293zm8.435-9.102a33.95 33.95 0 0 1-.913 4.85 62.45 62.45 0 0 0 5.062-3.026 207.1 207.1 0 0 1-4.149-1.824zM17.924 10.6a.504.504 0 0 1-.325-.12c-1.61-1.378-3.505-4.182-3.585-4.301a.5.5 0 0 1 .654-.718c.011.003.938.385 7.217 1.431a.499.499 0 0 1 .29.828c-1.758 1.953-3.979 2.813-4.073 2.848a.527.527 0 0 1-.178.032zm-2.277-3.854c.631.849 1.54 1.996 2.372 2.769a11.186 11.186 0 0 0 2.744-1.798c-2.583-.441-4.159-.755-5.116-.971z" />
                  <path fill="currentColor" d="M21.843 24.4a.5.5 0 0 1-.497-.552c.292-2.749-3.926-3.852-3.969-3.862a.5.5 0 0 1-.23-.838c.207-.207 5.139-5.098 11.327-7.784a.5.5 0 0 1 .689.559c-1.186 5.744-6.71 12.044-6.944 12.309a.51.51 0 0 1-.376.168zm-3.388-5.115c1.184.445 3.258 1.475 3.783 3.356 1.449-1.808 4.542-5.973 5.697-9.934-4.387 2.11-8.081 5.292-9.48 6.578z" />
                  <path fill="currentColor" d="m13.079 28.36-.475-.88c1.883-1.015 4.04-2.883 5.807-5.054-1.504 1.03-2.365 1.735-2.392 1.758l-.639-.77c.039-.032 1.764-1.447 4.631-3.22.787-1.266 1.392-2.568 1.703-3.816.053-.212.099-.417.136-.615-1.925-.687-3.701-1.094-4.921-1.269a.5.5 0 0 1-.297-.835c.085-.092 2.116-2.268 4.654-3.463a.5.5 0 0 1 .581.114c.067.073 1.44 1.615 1.091 4.805 1.155.45 2.345.997 3.491 1.648 2.759-1.24 5.892-2.356 9.229-3.03a.51.51 0 0 1 .481.168c.117.14.149.333.083.503-1.3 3.332-4.786 6.891-4.934 7.041a.503.503 0 0 1-.748-.04c-1.12-1.408-2.584-2.574-4.163-3.523a55.136 55.136 0 0 0-5.684 3.049c-2.02 3.153-5.069 6.048-7.634 7.429zm14.413-10.964c1.29.832 2.491 1.81 3.484 2.948.828-.898 2.815-3.168 3.942-5.422-2.65.61-5.158 1.493-7.426 2.474zm-4.693-1.274c-.033.163-.071.33-.113.5-.21.839-.544 1.701-.972 2.561a56.183 56.183 0 0 1 3.618-1.898 25.476 25.476 0 0 0-2.533-1.163zm-4.751-2.45c1.111.218 2.48.574 3.941 1.086.152-1.843-.346-2.972-.647-3.472-1.376.718-2.581 1.728-3.294 2.386z" />
                  <path fill="currentColor" d="M18.05 18.5c0 4.38-3.65 7.86-6.28 10.4-.44.43-1.93.5-1.93.5.37-.38.79-.78 1.24-1.21 2.5-2.42 5.97-5.73 5.97-9.69 0-4.69-1.89-6.54-3.38-8.02-.66-.67-1.22-1.31-1.56-2.09l.31-.13c.34.15.73.32 1.03.45.24.35.56.69.93 1.06 1.53 1.53 3.67 3.63 3.67 8.73z" />
                  <path fill="currentColor" d="M42.935 19.794s-.605.086-.775.106c-8.76.97-17.8 3.49-22.97 5.56-1.87.75-3.81 1.66-5.58 2.68-.01.01-.02.01-.04.02-1.04.6-3.57 1.84-5.62 2.93 3-3.19 8.62-5.65 10.86-6.55 5.07-2.03 13.78-4.48 22.35-5.53-1.01-1.18-3.48-3.68-8.34-5.54-2.84-1.1-7.16-1.72-10.97-2.27-6.06-.87-9.51-1.45-9.84-3.1-.07-.33-.02-.66.13-.98.33.54.8.92 1.11 1.14.15.1.26.16.3.18l.01.01c1.42.75 5.25 1.3 8.44 1.76 3.86.56 8.23 1.19 11.18 2.32 6.87 2.65 9.24 6.44 9.34 6.6.09.15.415.664.415.664z" />
                </svg>
                <h3 className="text-xl text-foreground font-semibold font-jakarta">Sql server</h3>
                <span className="text-sm font-mono text-primary">Database</span>
              </div>
              <p className="text-sm text-pretty">A powerful relational database platform for building efficient, secure, and scalable data-driven applications. Focused on database architecture, complex queries, performance tuning, and data consistency using Microsoft SQL Server.</p>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-3 cursor-default bg-card rounded-lg border border-border p-5 shadow-primary duration-200 hover:shadow-md">
              <div className="flex flex-col flex-wrap items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1251.74 754.67" className="h-12 w-12 text-primary mb-3">
                  <title>Docker</title>
                  <path fill="currentColor" d="M1077.76 0c-75.81 0-137.27 61.46-137.27 137.27C940.48 61.46 879.02 0 803.21 0H629.23v110.51c0 84.77 68.72 153.49 153.49 153.49h86.97v82.26h-84.37c-131.59 0-238.28-106.66-238.28-238.25V0H223.46C100.04 0 0 100.03 0 223.43v307.8c0 123.4 100.04 223.43 223.46 223.43h561.87c123.42 0 223.46-100.03 223.46-223.43V264h89.46c84.77 0 153.49-68.72 153.49-153.49V0z" />
                </svg>
                <h3 className="text-xl text-foreground font-semibold font-jakarta">Docker</h3>
                <span className="text-sm font-mono text-primary">DevOps</span>
              </div>
              <p className="text-sm text-pretty">Containerization for consistent development and production environments. Expert in multi-stage builds and orchestration.</p>
            </div>
          </div>
        </div>
        <H2 title="Complete skill set" />
        <div className="grid grid-cols-12 gap-5 mb-20">
          <div className="col-span-12 md:col-span-6 lg:col-span-4 border border-border bg-card rounded-lg p-5">
            <h3 className="text-xl font-cairo font-semibold text-primary mb-4 flex items-center">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              <span>Languages</span>
            </h3>
            <div className="space-y-3">
              <SkillRow title="C#" levelOutOf5={4} />
              <SkillRow title="TypeScript" levelOutOf5={4} />
              <SkillRow title="JavaScript" levelOutOf5={4} />
              <SkillRow title="SQL" levelOutOf5={4} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 border border-border bg-card rounded-lg p-5">
            <h3 className="text-xl font-cairo font-semibold text-primary mb-4 flex items-center">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              <span>Frameworks</span>
            </h3>
            <div className="space-y-3">
              <SkillRow title="Angular" levelOutOf5={4} />
              <SkillRow title="Next" levelOutOf5={4} />
              <SkillRow title="React" levelOutOf5={4} />
              <SkillRow title=".Net Core" levelOutOf5={4} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 border border-border bg-card rounded-lg p-5">
            <h3 className="text-xl font-cairo font-semibold text-primary mb-4 flex items-center">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              <span>Databases</span>
            </h3>
            <div className="space-y-3">
              <SkillRow title="SQL Server" levelOutOf5={4} />
              <SkillRow title="PostgreSQL" levelOutOf5={4} />
              <SkillRow title="Redis" levelOutOf5={4} />
              <SkillRow title="SQLite" levelOutOf5={4} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 border border-border bg-card rounded-lg p-5">
            <h3 className="text-xl font-cairo font-semibold text-primary mb-4 flex items-center">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              <span>Authentication</span>
            </h3>
            <div className="space-y-3">
              <SkillRow title="Identity" levelOutOf5={4} />
              <SkillRow title="JWT" levelOutOf5={4} />
              <SkillRow title="Role-Based Authorization" levelOutOf5={4} />
              <SkillRow title="Claims-Based Authorization" levelOutOf5={4} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 border border-border bg-card rounded-lg p-5">
            <h3 className="text-xl font-cairo font-semibold text-primary mb-4 flex items-center">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              <span>Frontend</span>
            </h3>
            <div className="space-y-3">
              <SkillRow title="Angular material" levelOutOf5={4} />
              <SkillRow title="TailwindCSS" levelOutOf5={4} />
              <SkillRow title="Bootstrap" levelOutOf5={4} />
              <SkillRow title="Shadcn" levelOutOf5={4} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 border border-border bg-card rounded-lg p-5">
            <h3 className="text-xl font-cairo font-semibold text-primary mb-4 flex items-center">
              <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
              <span>DevOps&Tools</span>
            </h3>
            <div className="space-y-3">
              <SkillRow title="Docker" levelOutOf5={4} />
              <SkillRow title="Git & GitHub" levelOutOf5={4} />
              <SkillRow title="CI/CD" levelOutOf5={4} />
            </div>
          </div>
        </div>
        <div className="p-8 border border-border rounded-lg bg-card text-center mb-20">
          <div className="mb-8">
            <H2 title="My development philosophy" mbTW="mb-4" />
            <p className="">How I approach backend development and architecture decisions.</p>
          </div>
          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-12 sm:col-span-6 md:col-span-3 inline-flex flex-col justify-center items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chart-line preview-icon w-10 h-10 text-primary">
                <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                <path d="m19 9-5 5-4-4-3 3" />
              </svg>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold font-jakarta text-foreground">Scalability first</h3>
                <p className="text-sm">Every line of code is written with growth in mind. From database design to API architecture.</p>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-6 md:col-span-3 inline-flex flex-col justify-center items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles preview-icon h-10 w-10 text-primary">
                <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                <path d="M20 2v4" />
                <path d="M22 4h-4" />
                <circle cx="4" cy="20" r="2" />
              </svg>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold font-jakarta text-foreground">Clean Code</h3>
                <p className="text-sm">Readable, maintainable code that follows SOLID principles and .Net best practices.</p>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-6 md:col-span-3 inline-flex flex-col justify-center items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap preview-icon h-10 w-10 text-primary">
                <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
              </svg>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold font-jakarta text-foreground">Performance Focused</h3>
                <p className="text-sm">Optimized queries, efficient caching, and monitoring to ensure fast response times.</p>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-6 md:col-span-3 inline-flex flex-col justify-center items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield preview-icon h-10 w-10 text-primary">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              </svg>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold font-jakarta text-foreground">Security Minded</h3>
                <p className="text-sm">Built-in security measures, proper authentication, and data protection at every layer.</p>
              </div>
            </div>
          </div>
        </div>
        <H2 title="Continuous Learning" />
        <p className="text-xl mb-8">Technology evolves rapidly, and so do I. I'm constantly exploring new tools, patterns, and best practices to deliver cutting-edge solutions.</p>
        <div className="bg-linear-to-b from-card to-primary-foreground border border-border rounded-lg p-8 max-w-2xl mx-auto">
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2 font-mono">
              <span className="text-text-muted">$ currently_learning --verbose</span>
            </li>
            <li className="flex items-center gap-2 font-mono">
              <span className="text-green-500">✓</span>
              <span className="text-foreground">Miscroservices Architecture</span>
            </li>
            <li className="flex items-center gap-2 font-mono">
              <span className="text-green-500">✓</span>
              <span className="text-foreground">Event-driven Architecture</span>
            </li>
            <li className="flex items-center gap-2 font-mono">
              <span className="text-green-500">✓</span>
              <span className="text-foreground">API performance optimization</span>
            </li>
            <li className="flex items-center gap-2 font-mono">
              <span className="text-primary">↻</span>
              <span className="text-foreground">Advanced Docker & Kubernetes</span>
            </li>
            <li className="flex items-center gap-2 font-mono">
              <span className="text-primary">৹</span>
              <span className="text-foreground">Machine Learning Integration</span>
            </li>
            <li className="flex items-center gap-2 font-mono">
              <span className="text-primary">৹</span>
              <span className="text-foreground">AI Development & LLM APIs</span>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
