"use client";

import { motion } from 'motion/react';
import { ArrowRight, Calendar, TrendingUp, User } from 'lucide-react';
import SplitText from '../components/SplitText';

const posts = [
  {
    title: 'Why modern advisory firms need product-grade design systems',
    excerpt: 'The best firms in 2026 look and feel like software products: fast, clear, and deeply intentional.',
    date: 'May 12, 2026',
    author: 'Trans-Venture',
    category: 'Design',
  },
  {
    title: 'M&A readiness is now an operating discipline',
    excerpt: 'Value creation increasingly starts before a mandate is signed. Readiness beats reaction.',
    date: 'April 28, 2026',
    author: 'Strategy Team',
    category: 'M&A',
  },
  {
    title: 'Global capability centers are becoming the new leverage layer',
    excerpt: 'A strong GCC strategy blends talent, compliance, and delivery architecture into one system.',
    date: 'April 14, 2026',
    author: 'Operations',
    category: 'GCC',
  },
];

export default function BlogPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-primary text-foreground">
      <section className="py-24 md:py-32 border-b border-border-light bg-brand-secondary/60">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs font-bold uppercase tracking-wider text-accent mb-4">Insights</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-tight max-w-4xl">
              <SplitText text="Market notes for 2026." />
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid gap-8 lg:grid-cols-3">
          {posts.map((post) => (
            <motion.article key={post.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-panel p-8 hover:border-accent/30 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-semibold text-accent mb-6 w-fit">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {post.category}
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4 leading-tight">{post.title}</h2>
                <p className="text-muted-foreground leading-relaxed text-sm font-normal mb-8">{post.excerpt}</p>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-muted-foreground border-t border-border pt-4">
                <span className="inline-flex items-center gap-2"><User className="h-4 w-4" /> {post.author}</span>
                <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" /> {post.date}</span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-12">
          <div className="glass-panel p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent mb-2">Need deeper analysis?</p>
              <h2 className="text-2xl font-bold text-foreground">We can build a content system around your market position.</h2>
            </div>
            <a href="/contact-us" className="btn-brand">
              Talk to us <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}