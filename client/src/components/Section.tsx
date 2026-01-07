import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  title?: string;
}

export function Section({ id, children, className, title }: SectionProps) {
  return (
    <section 
      id={id} 
      className={cn(
        "min-h-screen w-full flex flex-col justify-center px-6 py-24 md:px-12 lg:px-24 snap-start relative",
        className
      )}
    >
      <div className="max-w-5xl mx-auto w-full">
        {title && (
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-16 text-primary tracking-tighter"
          >
            {title}
            <span className="text-accent">.</span>
          </motion.h2>
        )}
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
