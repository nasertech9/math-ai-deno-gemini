
import React, { useEffect, useRef } from 'react';

interface MathRendererProps {
  content: string;
  inline?: boolean;
  className?: string;
}

const MathRenderer: React.FC<MathRendererProps> = ({ content, inline = false, className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && (window as any).katex) {
      const katex = (window as any).katex;
      
      // Basic parser to find $$ ... $$ and render them
      const parts = content.split(/(\$\$.*?\$\$)/g);
      containerRef.current.innerHTML = '';

      parts.forEach(part => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const math = part.slice(2, -2);
          const span = document.createElement('span');
          try {
            katex.render(math, span, {
              throwOnError: false,
              displayMode: !inline
            });
            containerRef.current?.appendChild(span);
          } catch (e) {
            containerRef.current?.appendChild(document.createTextNode(part));
          }
        } else {
          const span = document.createElement('span');
          span.textContent = part;
          containerRef.current?.appendChild(span);
        }
      });
    }
  }, [content, inline]);

  return <div ref={containerRef} className={`${className} leading-relaxed`} />;
};

export default MathRenderer;
