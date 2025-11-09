import Link from "next/link"

export function CallToAction() {
  return (
    <section className="bg-accent text-accent-foreground py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Future?</h2>
        <p className="text-lg mb-8 opacity-90">Join our vibrant community of learners and innovators</p>
        <Link
          href="/admission"
          className="bg-accent-foreground text-accent px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity inline-block"
        >
          Apply Now
        </Link>
      </div>
    </section>
  )
}
