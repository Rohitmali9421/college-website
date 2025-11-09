import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Academics() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6">Academic Programs</h1>

            <div className="bg-white p-8 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-6">Degree Programs</h2>

              <div className="space-y-6">
                <div className="border-l-4 border-accent pl-4">
                  <h3 className="text-xl font-semibold text-foreground">Bachelor of Engineering</h3>
                  <p className="text-muted-foreground mt-2">
                    4-year comprehensive programs in multiple engineering disciplines with hands-on learning
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="text-xl font-semibold text-foreground">Master of Engineering</h3>
                  <p className="text-muted-foreground mt-2">
                    Advanced 2-year programs for specialized engineering fields with research focus
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="text-xl font-semibold text-foreground">Certificate Programs</h3>
                  <p className="text-muted-foreground mt-2">
                    Short-term skill development courses in emerging technologies and professional development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
