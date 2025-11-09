import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4 bg-muted/50">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6">About D.Y. Patil College</h1>
            <p className="text-xl text-muted-foreground mb-12">
              Founded in 1995, D.Y. Patil College has been a beacon of excellence in higher education.
            </p>

            <div className="space-y-8 bg-white p-8 rounded-lg border border-border">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To provide world-class education that empowers students with knowledge, skills, and values needed to
                  excel in their careers and contribute positively to society.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To be a globally recognized institution fostering innovation, research, and excellence in engineering
                  and technology education.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Key Achievements</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span>NAAC Accreditation with A+ Grade</span>
                  </li>
                  <li className="flex space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span>ISO 9001:2015 Certified Institution</span>
                  </li>
                  <li className="flex space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span>Ranked among top 100 engineering colleges</span>
                  </li>
                  <li className="flex space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span>International partnerships with 20+ universities</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
