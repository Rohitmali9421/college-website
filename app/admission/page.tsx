import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Admission() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6">Admission Information</h1>

            <div className="space-y-8">
              <div className="bg-primary text-primary-foreground p-8 rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Eligibility Criteria</h2>
                <ul className="space-y-2">
                  <li>• 12th pass with Physics, Chemistry, and Mathematics</li>
                  <li>• Valid JEE Main/Advanced score</li>
                  <li>• Minimum 50% aggregate marks in qualifying exam</li>
                  <li>• Reserved category students eligible as per government norms</li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-lg border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-4">Application Process</h2>
                <ol className="space-y-4 text-muted-foreground">
                  <li className="flex space-x-4">
                    <span className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      1
                    </span>
                    <span>Register on the admission portal</span>
                  </li>
                  <li className="flex space-x-4">
                    <span className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      2
                    </span>
                    <span>Fill application form with required details</span>
                  </li>
                  <li className="flex space-x-4">
                    <span className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      3
                    </span>
                    <span>Submit necessary documents</span>
                  </li>
                  <li className="flex space-x-4">
                    <span className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      4
                    </span>
                    <span>Participate in counseling and confirm admission</span>
                  </li>
                </ol>
              </div>

              <div className="bg-accent/10 p-8 rounded-lg border border-accent">
                <h2 className="text-2xl font-bold text-foreground mb-4">Important Dates</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Application Deadline:</span>
                    <span className="text-muted-foreground">December 31, 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Merit List Release:</span>
                    <span className="text-muted-foreground">January 15, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Counseling Dates:</span>
                    <span className="text-muted-foreground">January 20-30, 2025</span>
                  </div>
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
