import React from 'react';
import { motion } from 'motion/react';
import { 
  Minus, 
  Menu
} from 'lucide-react';
import { essayContent, references } from './content';
import { cn } from './lib/utils';

export default function App() {
  return (
    <div className="min-h-screen bg-bg selection:bg-white selection:text-black">
      {/* Minimal Header */}
      <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference px-6 py-8 flex justify-between items-center">
        <div className="text-xl font-display italic font-bold">The Algorithmic Gaze</div>
        <div className="flex gap-12 text-[10px] uppercase tracking-widest font-medium opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
          <Menu size={18} />
        </div>
      </nav>

      {/* Hero Section */}
      <header className="h-screen flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="flex items-center justify-center gap-4 mb-8 text-[11px] uppercase tracking-[0.4em] text-muted">
            <Minus size={16} />
            <span>Digital Essay 2026</span>
            <Minus size={16} />
          </div>
          <h1 className="text-6xl md:text-8xl font-display mb-12 leading-[1.1]">
            A Post-Cyberfeminist<br/>
            <span className="italic">Critique</span>
          </h1>
          <p className="text-lg md:text-xl text-muted font-light max-w-xl mx-auto leading-relaxed">
            Patriarchal Beauty Bias Embedded in AIGC Female Image Generation Algorithms
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-muted"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-white/20" />
        </motion.div>
      </header>

      {/* Content Sections */}
      <main className="pb-32">
        {essayContent.map((section, index) => (
          <article 
            key={section.id} 
            className="py-32 md:py-48 border-t border-white/5"
          >
            <div className="content-max-width">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <div className="font-display italic text-4xl text-muted/30 mb-6">0{index + 1}</div>
                <h2 className="text-4xl md:text-5xl font-display mb-12">
                  {section.title}
                </h2>
                
                <div className="space-y-12 mb-20 text-lg md:text-xl leading-relaxed text-brand/80">
                  {section.content.map((item, i) => (
                    <div key={i} className="group">
                      <h3 className="text-[11px] uppercase tracking-[0.3em] text-muted mb-4 flex items-center gap-3">
                        <span className="w-4 h-[1px] bg-muted/40" />
                        {item.heading}
                      </h3>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>

                {/* Right: Visual Content */}
                {(section.audiovisual.image || section.audiovisual.video) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative group lg:mt-12"
                  >
                    <div className={cn(
                      "grid gap-8",
                      section.audiovisual.image && section.audiovisual.video ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
                    )}>
                      {section.audiovisual.image && (
                        <div className="relative overflow-hidden bg-white/5 transition-all duration-700">
                          <img 
                            src={section.audiovisual.image} 
                            alt={section.audiovisual.imageAlt}
                            className="w-full h-auto grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-widest text-white/40 flex flex-col gap-1">
                            <div>Figure {index + 1}a: {section.audiovisual.imageAlt}</div>
                            {section.audiovisual.imageSource && (
                              <div className="opacity-60 italic normal-case">Image source: {section.audiovisual.imageSource}</div>
                            )}
                          </div>
                        </div>
                      )}

                      {section.audiovisual.video && (
                        <div className="relative aspect-[9/16] overflow-hidden bg-black transition-all duration-700 max-w-[400px] mx-auto w-full border border-white/10">
                          <iframe
                            src={section.audiovisual.video}
                            className="w-full h-full border-0"
                            allowTransparency
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                            title={`Reel ${index + 1}`}
                          />
                          <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-widest text-white/40">
                            Figure {index + 1}b: Audiovisual Reference
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </article>
        ))}
      </main>

      {/* Simplified Footer */}
      <footer className="py-32 px-6 border-t border-white/5 bg-white/2">
        <div className="content-max-width">
          <h2 className="text-4xl font-display italic mb-16 text-center">Reclaiming Digital Sovereignty</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 mb-24">
            <div className="col-span-full mb-4">
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-muted border-b border-white/10 pb-4 mb-8">References</h4>
            </div>
            {references.map((ref, i) => (
              <div key={i} className="text-xs text-muted/60 hover:text-muted transition-colors leading-relaxed">
                {ref}
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="text-muted text-sm space-y-2 mb-16">
              <p className="opacity-50 tracking-[0.2em] text-[10px] uppercase">Built for the Algorithmic Review — 2026</p>
            </div>
            <div className="flex justify-center gap-8 opacity-20">
              <Minus size={24} />
              <Minus size={24} />
              <Minus size={24} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
