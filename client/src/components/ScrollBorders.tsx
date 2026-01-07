import { ChevronUp, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export function ScrollBorders() {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const sections = ["hello", "about", "resume", "education", "skills", "projects", "footer"];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      const sectionElements = sections.map(id => document.getElementById(id));
      
      let newIndex = 0;
      sectionElements.forEach((el, index) => {
        if (el && el.offsetTop <= scrollPosition) {
          newIndex = index;
        }
      });
      
      setCurrentSectionIndex(newIndex);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    if (index >= 0 && index < sections.length) {
      const element = document.getElementById(sections[index]);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* Top Border */}
      <div 
        onClick={() => scrollToSection(currentSectionIndex - 1)}
        className={`fixed top-0 left-0 right-0 h-12 z-50 flex items-center justify-center 
          transition-all duration-300 group cursor-pointer
          ${currentSectionIndex === 0 ? 'opacity-0 pointer-events-none' : 'hover:bg-primary/5 hover:h-16'}`}
      >
        <ChevronUp className="w-8 h-8 text-muted-foreground/50 group-hover:text-primary transition-colors" />
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Bottom Border */}
      <div 
        onClick={() => scrollToSection(currentSectionIndex + 1)}
        className={`fixed bottom-0 left-0 right-0 h-12 z-50 flex items-center justify-center 
          transition-all duration-300 group cursor-pointer
          ${currentSectionIndex === sections.length - 1 ? 'opacity-0 pointer-events-none' : 'hover:bg-primary/5 hover:h-16'}`}
      >
        <ChevronDown className="w-8 h-8 text-muted-foreground/50 group-hover:text-primary transition-colors" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </>
  );
}
