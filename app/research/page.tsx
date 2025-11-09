import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Research() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6">Research & Innovation</h1>

            <div className="space-y-8">
              <div className="bg-white p-8 rounded-lg border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-4">Research Centers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: "AI & Machine Learning Lab", focus: "Deep Learning, NLP, Computer Vision" },
                    { name: "IoT & Embedded Systems", focus: "5G, Smart Devices, Robotics" },
                    { name: "Renewable Energy Research", focus: "Solar, Wind, Energy Storage" },
                    { name: "Smart Infrastructure", focus: "Sustainable Cities, Smart Grids" },
                  ].map((center, idx) => (
                    <div key={idx} className="border border-border rounded-lg p-4">
                      <h3 className="font-semibold text-foreground text-lg">{center.name}</h3>
                      <p className="text-muted-foreground text-sm mt-2">{center.focus}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-accent/10 p-8 rounded-lg border border-accent">
                <h2 className="text-2xl font-bold text-foreground mb-4">2024 Research Highlights</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span>50+ research papers published in international journals</span>
                  </li>
                  <li className="flex space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span>10 patents filed for innovative technologies</span>
                  </li>
                  <li className="flex space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span>5 successful tech startups incubated at our facility</span>
                  </li>
                  <li className="flex space-x-3">
                    <span className="text-accent font-bold">•</span>
                    <span>Collaboration with 15+ international research institutions</span>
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
