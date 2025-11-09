import Link from "next/link"
import { newsData } from "@/data/mock-data"
import { ArrowRight } from "lucide-react"

export function NewsSection() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-2">Latest News</h2>
            <p className="text-muted-foreground">Stay updated with college announcements</p>
          </div>
          <Link
            href="/news"
            className="text-accent font-semibold flex items-center space-x-2 hover:space-x-3 transition-all"
          >
            <span>View All</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsData.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-40 bg-muted overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-4">
                <span className="text-xs font-semibold text-accent uppercase">{article.category}</span>
                <h3 className="text-lg font-semibold text-foreground mt-2 mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{article.excerpt}</p>
                <p className="text-xs text-muted-foreground">{article.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
