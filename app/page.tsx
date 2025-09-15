"use client"
import Link from "next/link"
import Image from "next/image"

import {
  ArrowRight,
  Briefcase,
  Code,
  Download,
  ExternalLink,
  Gitlab,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import SkillProgress from "@/components/skill-progress"

const projects = [
      {
        link: "https://www.singhtek.com/",
        title: "Singh Soft Private Limited",
        subtitle:"(HTML5, CSS 3, BOOTSTRAP 5.3 and Laravel Framework)",
      },
       {
         link: "https://www.shaadidukaan.com/",
         title: "Shadi Dukaan",
         subtitle:"(HTML5, CSS 3, BOOTSTRAP 5.3 and PHP Framework)",
       },
        {
         link: "https://www.shaadidukaan.com/app/",
         title: "Shadi Dukaan App",
         subtitle:"(HTML5, CSS 3, BOOTSTRAP 5.3 and PHP Framework)",
          },
      {
       link: "https://www.rctheme.com/htmldemo/acehost/",
       title: "ACE Host",
       subtitle:"(HTML5, CSS 3, BOOTSTRAP 5.3)",
        },
    {
      link: "https://www.rctheme.com/htmldemo/zhostv2/",
      title: "Hosting V2",
      subtitle:"(HTML5, CSS 3, BOOTSTRAP 5.3)",
       },
   {
      link: "https://www.aryausa.com/",
      title: "Arya Innovate",
      subtitle:"HTML5, CSS 3, BOOTSTRAP 5.3 and PHP framework",
       },
        {
        link: "https://kezza.co.in/",
        title: "Kezza Health Solution",
        subtitle:"HTML5, CSS 3, BOOTSTRAP 5.3",
         },
     {
        link: "https://www.arkasoftwares.com",
        title: "Arka Software Private Limited",
        subtitle:"WordPress",
         },
   {
     link: "https://www.figma.com/proto/jEWclK3uaF0865d2ej1sFe",
     title: "Ra PESA",
     subtitle:"UI UX Figma",
      },
  {
     link: "https://www.figma.com/design/Rl3knnYqttsT9HAAht0zLg",
     title: "Stream Line Shipping",
     subtitle:"UI UX Figma",
      },
  {
     link: "https://www.figma.com/design/HogmkcPXwJQHlylTs59JBM",
     title: "Hope Web Solution",
     subtitle:"UI UX Figma",
      },
   {
       link: "https://www.figma.com/design/umkNedUKOl0K8ZpaaDHKIy",
       title: "Grocery Collection",
       subtitle:"UI UX Figma",
        },
     {
         link: "https://www.figma.com/design/nUqccm3C3iftYgFcnf3GbP",
         title: "On Line Grocery Store",
         subtitle:"UI UX Figma",
          },

]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Code className="h-5 w-5" />
            <span>Vinod Yadav</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#about" className="text-sm font-medium hover:text-primary">
              About
            </Link>
            <Link href="#project" className="text-sm font-medium hover:text-primary">
              Projects
            </Link>
            <Link href="#skills" className="text-sm font-medium hover:text-primary">
              Skills
            </Link>
            <Link href="#experience" className="text-sm font-medium hover:text-primary">
              Experience
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
<section className="py-20 md:py-32">
<div className="container grid lg:grid-cols-2 gap-12 items-center">
{/* Image left */}
<div className="flex justify-center">
<div className="relative w-72 h-72 rounded-full overflow-hidden border-8 border-cyan-400 shadow-lg shadow-cyan-500/50">
<Image
src="/images/vinodProfile.jpeg"
alt="Vinod Yadav"
fill
className="object-cover"
sizes="288px"
priority
/>
</div>
</div>
{/* Text right */}
<div className="space-y-6">
<h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
Hi, I'm <span className="text-cyan-400">Vinod Yadav</span>
</h1>
<p className="text-lg text-gray-200 max-w-xl">
7+ Years of expertise in <span className="text-cyan-300">PHP</span>, <span className="text-cyan-300">Laravel</span> & <span className="text-cyan-300">WordPress</span> development. Passionate about scalable web apps & high-performance systems.
</p>
<Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white">
Let’s Connect <ArrowRight className="ml-2 h-4 w-4" />
</Button>
</div>
</div>
</section>

        {/* About Section */}
       <section id="about" className="py-20 bg-white text-gray-900">
       <div className="container grid lg:grid-cols-2 gap-12 items-center">
       <div className="space-y-6">
       <h2 className="text-3xl font-bold">About Me</h2>
       <p>
       Creative Senior Developer with strong focus on backend systems, API integrations, and scalable solutions.
       Known for delivering reliable, secure, and optimized apps for clients worldwide.
       </p>
       <ul className="space-y-2 text-sm">
       <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-cyan-500" /> Jaipur, Rajasthan</li>
       <li className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-cyan-500" /> 7+ Years Experience</li>
       <li className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-cyan-500" /> B.Tech Holder</li>
       <li className="flex items-center gap-2"><Code className="h-4 w-4 text-cyan-500" /> PHP, Laravel & WordPress</li>
       </ul>
       </div>
       <div className="flex justify-center">
       <Image
       src="/images/vinodProfile.jpeg"
       alt="About Vinod"
       width={400}
       height={400}
       className="rounded-xl shadow-xl"
       />
       </div>
       </div>
       </section>

     {/* Projects */}
     <section id="project" className="py-20">
     <div className="container text-center">
     <h2 className="text-4xl font-bold mb-10">Projects</h2>
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
     {projects.map((p, i) => (
     <Card key={i} className="bg-white/10 border border-white/20 backdrop-blur hover:scale-105 transition">
     <CardHeader>
     <CardTitle>{p.title}</CardTitle>
     <CardDescription>{p.subtitle}</CardDescription>
     </CardHeader>
     <CardContent>
     <a
     href={p.link}
     target="_blank"
     rel="noopener noreferrer"
     className="inline-block mt-3 text-sm text-white bg-cyan-500 px-3 py-1 rounded hover:bg-cyan-600"
     >
     View Project
     </a>
     </CardContent>
     </Card>
     ))}
     </div>
     </div>
     </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 bg-gradient-to-br from-purple-600 via-indigo-700 to-blue-900 text-white">
                <div className="container px-4 md:px-6">
                  <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                      <div className="inline-block rounded-lg bg-emerald-500 px-3 py-1 text-sm text-white">Skills</div>
                      <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-cyan-300">Technical Expertise</h2>
                      <p className="max-w-[900px] text-gray-200 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Specialized in <span className="text-emerald-300">PHP</span> (3+ Years), <span className="text-emerald-300">Laravel</span> (2.5 Years) & <span className="text-emerald-300">WordPress</span> (2 Years) development.
                      </p>
                    </div>
                  </div>
                  <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-2">
                    <Card className="bg-white/10 border border-white/20 backdrop-blur">
                      <CardHeader>
                        <CardTitle className="text-cyan-300">Core Technologies</CardTitle>
                        <CardDescription className="text-gray-300">Primary programming languages and frameworks</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <SkillProgress name="PHP" level={9.0} />
                        <SkillProgress name="Laravel" level={9.5} />
                        <SkillProgress name="WordPress" level={8.0} />
                        <SkillProgress name="Next.JS" level={9.0} />
                        <SkillProgress name="Node.JS" level={8.5} />
                        <SkillProgress name="JavaScript" level={8.0} />
                        <SkillProgress name="HTML/CSS" level={8.0} />
                      </CardContent>
                    </Card>
                    <Card className="bg-white/10 border border-white/20 backdrop-blur">
                      <CardHeader>
                        <CardTitle className="text-cyan-300">Frameworks & Tools</CardTitle>
                        <CardDescription className="text-gray-300">Modern development tools and frameworks</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <SkillProgress name="Design Pattern" level={9.5} />
                        <SkillProgress name="Google MAP KIT" level={9.5} />
                        <SkillProgress name="Agora Framework" level={9.5} />
                        <SkillProgress name="Payment Gateway" level={9.5} />
                        <SkillProgress name="Socket Kit" level={9.5} />
                        <SkillProgress name="REST APIs" level={9.5} />
                        <SkillProgress name="Database" level={9.5} />
                      </CardContent>
                    </Card>
                  </div>
                  <div className="mx-auto max-w-5xl">
                    <Card className="bg-white/10 border border-white/20 backdrop-blur">
                      <CardHeader>
                        <CardTitle className="text-cyan-300">Additional Skills</CardTitle>
                        <CardDescription className="text-gray-300">Other technical and professional competencies</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          <Badge className="bg-emerald-500 text-white">Problem-solving</Badge>
                          <Badge className="bg-cyan-500 text-white">Team collaboration</Badge>
                          <Badge className="bg-indigo-500 text-white">API integration</Badge>
                          <Badge className="bg-purple-500 text-white">Software development</Badge>
                          <Badge className="bg-emerald-500 text-white">Product development</Badge>
                          <Badge className="bg-cyan-500 text-white">Object-oriented programming</Badge>
                          <Badge className="bg-indigo-500 text-white">Requirements gathering</Badge>
                          <Badge className="bg-purple-500 text-white">Front-end development</Badge>
                          <Badge className="bg-emerald-500 text-white">Performance optimization</Badge>
                          <Badge className="bg-cyan-500 text-white">App security</Badge>
                          <Badge className="bg-indigo-500 text-white">Technical support</Badge>
                          <Badge className="bg-purple-500 text-white">RESTful APIs</Badge>
                          <Badge className="bg-emerald-500 text-white">Database management</Badge>
                          <Badge className="bg-cyan-500 text-white">Coding standards</Badge>
                          <Badge className="bg-indigo-500 text-white">Web services implement</Badge>
                          <Badge className="bg-purple-500 text-white">Code optimization</Badge>
                          <Badge className="bg-emerald-500 text-white">Full-stack development</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </section>


        {/* Experience Section */}
        <section id="experience" className="py-24 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Experience</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Professional Journey</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Over 7+ years of experience working with leading companies and delivering exceptional App developement & solutions.
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-3xl py-12">
              <div className="space-y-8">
                {/* Current Job */}
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>PHP, WordPress & Laravel Developer And Team Lead</CardTitle>
                        <CardDescription>SinghTech Pvt. Ltd.</CardDescription>
                      </div>
                      <Badge>March 2023 - Present</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                  <ul className="space-y-2 text-sm">
                <li>
                • Led end-to-end development of scalable backend systems using PHP, Laravel, and WordPress, ensuring secure, optimized, and high-performance solutions.
                </li>
                <li>
                • Debugged and resolved complex server-side and database issues, improving system reliability and application performance.
                </li>
                <li>
                • Collaborated with frontend developers, UI/UX designers, and QA teams to deliver seamless, integrated web applications.
              </li>
              <li>
                • Accelerated development cycles by creating reusable modules, APIs, and plugins, maintaining shared code libraries for efficient project delivery.
              </li>
              <li>
              • Coordinated with frontend and mobile teams to ensure smooth API integrations and on-time project delivery.
              </li>
              </ul>
                  </CardContent>
                </Card>

                               <Card>
                                  <CardHeader>
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <CardTitle>PHP, Laravel & WordPress Developer</CardTitle>
                                        <CardDescription>Shaadidukaan Pvt. Ltd.</CardDescription>
                                      </div>
                                      <Badge variant="secondary">October 2021 - March 2023</Badge>
                                    </div>
                                  </CardHeader>
                                  <CardContent>
                                  <ul className="space-y-2 text-sm">
                                   <li>
                                    • Led the architecture, development, and deployment of scalable backend solutions using PHP, Laravel, and MySQL.
                                  </li>
                                  <li>
                                  • Delivered custom WordPress websites and plugins, ensuring performance optimization, security, and seamless user experience.
                                  </li>
                                  <li>
                                  • Managed end-to-end project lifecycle as Team Lead, including sprint planning, code reviews, and mentoring backend developers.
                                  </li>
                                  <li>
                                  • Integrated RESTful APIs, third-party services, and payment gateways for enterprise-grade applications.
                                  </li>
                                  <li>
                                  • Implemented secure coding practices, database optimization, and caching strategies to enhance system performance.
                                  </li>
                                  </ul>

                                  </CardContent>
                                </Card>

                {/* Previous Job */}
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>PHP & Laravel Developer</CardTitle>
                        <CardDescription>Rctheme Pvt. Ltd.</CardDescription>
                      </div>
                      <Badge variant="secondary">September 2019 - October 2021</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                  <ul className="space-y-2 text-sm">
                   <li>
                    • Led the architecture, development, and deployment of scalable backend systems using PHP, Laravel, and MySQL/PostgreSQL.
                  </li>
                  <li>
                  • Delivered robust RESTful APIs to power cross-platform mobile and web applications, ensuring secure and efficient data flow.
                  </li>
                  <li>
                  • Managed end-to-end backend project lifecycle as Team Lead, including code reviews, sprint planning, and mentoring junior backend developers.
                  </li>
                  <li>
                  • Optimized database queries, caching, and server performance, implemented secure authentication/authorization.
                  </li>
                  </ul>

                  </CardContent>
                </Card>

                {/* First Job */}
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>PHP Developer</CardTitle>
                        <CardDescription>Arka Info Solution</CardDescription>
                      </div>
                      <Badge variant="secondary">March 2018 - September 2019</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                  <ul className="space-y-2 text-sm">
                 <li>
                  • Started as an Intern and grew into a Backend Developer role, contributing to the design and development of scalable backend systems.
                </li>
                <li>
                • Developed and maintained RESTful APIs and database-driven applications, ensuring high performance and security.
                </li>
                <li>
                • Collaborated closely with frontend, mobile, and QA teams to deliver seamless integrations and reliable web/mobile solutions.
                </li>
                <li>
                • Implemented best practices in code optimization, database queries, and API performance tuning to improve system efficiency.
                </li>
                </ul>

                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Contact</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Let's Work Together</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Ready to bring your ideas to life? Let's discuss your next project.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="container flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Code className="h-4 w-4" />
            <span>© {new Date().getFullYear()} Vinod Yadav. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
