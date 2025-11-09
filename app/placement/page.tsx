import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { placementData } from "@/data/mock-data"

export default function Placement() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6">Placement Statistics</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              {[
                { label: "Placement Rate", value: "95%" },
                { label: "Average Package", value: "8.5 LPA" },
                { label: "Highest Package", value: "18 LPA" },
                { label: "Companies Visiting", value: "150+" },
              ].map((stat, idx) => (
                <div key={idx} className="bg-primary text-primary-foreground p-6 rounded-lg text-center">
                  <p className="text-4xl font-bold mb-2">{stat.value}</p>
                  <p className="text-sm opacity-90">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">Company</th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">Position</th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">Package</th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">Department</th>
                  </tr>
                </thead>
                <tbody>
                  {placementData.map((placement) => (
                    <tr key={placement.id} className="border-t border-border hover:bg-muted/50">
                      <td className="px-6 py-4 text-foreground">{placement.company}</td>
                      <td className="px-6 py-4 text-foreground">{placement.role}</td>
                      <td className="px-6 py-4 text-accent font-semibold">{placement.package}</td>
                      <td className="px-6 py-4 text-muted-foreground">{placement.department}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
