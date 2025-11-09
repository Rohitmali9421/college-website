import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { departmentsData } from "@/data/mock-data"

export default function Departments() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6">Our Departments</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {departmentsData.map((dept) => (
                <div
                  key={dept.id}
                  className="bg-white p-6 rounded-lg border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{dept.name}</h3>
                      <p className="text-accent font-semibold text-sm">{dept.shortName}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{dept.description}</p>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Established: {dept.established}</span>
                    <span>Students: {dept.students}+</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
