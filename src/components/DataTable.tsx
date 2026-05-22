import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface TableProps {
  data: {
    headers: string[];
    rows: string[][];
  };
  accentColor: string;
}

export function DataTable({ data, accentColor }: TableProps) {
  const tableRef = useRef<HTMLDivElement>(null);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  useGSAP(() => {
    const rows = gsap.utils.toArray('.stagger-row', tableRef.current);
    
    gsap.fromTo(rows,
      { y: 20, opacity: 0, scale: 0.98 },
      { 
        y: 0, 
        opacity: 1, 
        scale: 1,
        duration: 0.8, 
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: tableRef.current,
          start: "top 85%",
        }
      }
    );
  }, { scope: tableRef });

  return (
    <div ref={tableRef} className="w-full mt-8 bg-white rounded-[2rem] border border-black/5 p-4 md:p-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
      
      <div className="w-full">
        
        {/* Table Headers (Grid) */}
        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-12 gap-6 pb-4 border-b border-black/5 mb-4">
          {data.headers.map((header: string, i: number) => (
            <div key={i} className={`text-[11px] uppercase tracking-widest font-bold ${accentColor} opacity-80 ${i === 0 ? 'lg:col-span-3' : i === 1 ? 'lg:col-span-4' : 'lg:col-span-5'}`}>
              {header}
            </div>
          ))}
        </div>

        {/* Table Rows */}
        <div className="flex flex-col gap-2">
          {data.rows.map((row: string[], rowIndex: number) => {
            const isHovered = hoveredRow === rowIndex;
            const isOtherHovered = hoveredRow !== null && hoveredRow !== rowIndex;

            return (
              <div 
                key={rowIndex} 
                onMouseEnter={() => setHoveredRow(rowIndex)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`stagger-row grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 p-4 rounded-xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-default ${
                  isHovered 
                    ? 'bg-black/[0.03] scale-[1.01] z-10 box-shadow-sm' 
                    : isOtherHovered 
                      ? 'bg-transparent opacity-60 scale-[0.99]'
                      : 'bg-transparent hover:bg-black/[0.02]'
                }`}
              >
                {/* Mobile Header Prefix & Content */}
                {row.map((cell: string, cellIndex: number) => (
                  <div 
                    key={cellIndex} 
                    className={`flex flex-col justify-center ${cellIndex === 0 ? 'lg:col-span-3' : cellIndex === 1 ? 'lg:col-span-4' : 'lg:col-span-5'}`}
                  >
                    <span className="lg:hidden text-[10px] font-bold uppercase tracking-widest text-black/40 mb-1">
                      {data.headers[cellIndex]}
                    </span>
                    <span className={`text-[15px] leading-relaxed transition-colors duration-300 ${
                      cellIndex === 0 
                        ? `font-semibold ${isHovered ? 'text-black' : 'text-black/80'}` 
                        : isHovered ? 'text-black/90' : 'text-black/60'
                    }`}>
                      {cell}
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

