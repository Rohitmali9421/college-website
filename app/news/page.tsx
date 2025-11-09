import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { newsData } from "@/data/mock-data"

export default function News() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-12">All News & Updates</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsData.map((article) => (
                <article
                  key={article.id}
                  className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="h-48 bg-muted overflow-hidden">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-accent uppercase">{article.category}</span>
                    <h3 className="text-lg font-semibold text-foreground mt-3 mb-2">{article.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{article.excerpt}</p>
                    <p className="text-xs text-muted-foreground">{article.date}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
