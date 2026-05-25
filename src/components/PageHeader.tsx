import React from 'react';
import { motion } from 'motion/react';
import SplitText from './SplitText';

interface PageHeaderProps {
  category: string;
  title: string;
  description?: string;
}

export const PageHeader = ({ category, title, description }: PageHeaderProps) => {
  return (
    <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden border-b border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-accent mb-4">
            {category}
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
            <SplitText text={title} />
          </h1>
          {description && (
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
