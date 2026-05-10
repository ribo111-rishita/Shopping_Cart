import React, { useState } from 'react';
import { Search, Loader2, Sparkles, CheckCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link as RouterLink } from 'react-router-dom';
import { GoogleGenAI, Type } from '@google/genai';

const GeneratePath = () => {
  const [query, setQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPath, setGeneratedPath] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsGenerating(true);
    setGeneratedPath(null);
    setError(null);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Gemini API key is not configured. Please add GEMINI_API_KEY to your environment secrets.");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Create a structured exactly 5-step learning path for someone who wants to learn: "${query}".`,
        config: {
          systemInstruction: "You are an expert learning advisor. Provide structured learning modules.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "A catchy, inspiring title for this learning path",
              },
              modules: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Exactly 5 sequential modules for learning the topic",
              },
            },
            required: ["title", "modules"],
          },
        },
      });

      const parsedData = JSON.parse(response.text);
      
      if (!parsedData.title || !parsedData.modules || !Array.isArray(parsedData.modules)) {
        throw new Error("AI returned an invalid format. Please try again.");
      }

      setGeneratedPath({
        title: parsedData.title,
        modules: parsedData.modules.slice(0, 5) // Ensure exactly 5
      });
    } catch (err) {
      console.error("Gemini Generation Error:", err);
      setError(err.message || "Failed to generate path. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="generate-path-section glow-effect" style={{ padding: '120px 0', background: 'var(--bg-main)' }} id="generate">
      <div className="container" style={{ maxWidth: '800px', position: 'relative' }}>
        <div className="glass-premium" style={{ padding: '48px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <Sparkles size={40} style={{ color: '#60a5fa', marginBottom: '20px' }} />
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Generate Your Learning Path</h2>
          <p style={{ color: '#9ca3af', marginBottom: '32px' }}>
            Tell us what you want to learn, and our AI will build a custom roadmap tailored just for you.
          </p>

          <form onSubmit={handleGenerate} style={{ display: 'flex', gap: '12px', marginBottom: '40px' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={20} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '16px', color: '#6b7280' }} />
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What do you want to learn? (e.g. UX Design, Web Dev)"
                style={{
                  width: '100%',
                  padding: '18px 16px 18px 52px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  background: 'rgba(0, 0, 0, 0.3)',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                className="premium-input"
              />
            </div>
            <button 
              type="submit"
              disabled={isGenerating || !query.trim()}
              style={{
                background: '#3b82f6',
                color: 'white',
                border: 'none',
                padding: '0 32px',
                borderRadius: '12px',
                fontWeight: '600',
                fontSize: '16px',
                cursor: (isGenerating || !query.trim()) ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                opacity: (isGenerating || !query.trim()) ? 0.7 : 1,
                transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
              }}
            >
              {isGenerating ? <Loader2 className="animate-spin" size={18} /> : 'Generate Path'}
            </button>
          </form>

          {/* Premium Loader */}
          <AnimatePresence>
            {isGenerating && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="ai-scanner"
                style={{ marginBottom: '40px', overflow: 'hidden' }}
              >
                <div style={{ color: '#60a5fa', fontSize: '14px', marginBottom: '12px', fontWeight: '500', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <Sparkles size={16} className="pulse-icon" />
                  Analyzing 10,000+ career paths...
                </div>
                <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
                  <motion.div 
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                    style={{ width: '50%', height: '100%', background: 'linear-gradient(90deg, transparent, #3b82f6, transparent)', position: 'absolute' }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', padding: '16px', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.3)', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left' }}
              >
                <AlertCircle size={20} style={{ flexShrink: 0 }} />
                <div style={{ fontSize: '14px', lineHeight: '1.5' }}>{error}</div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {generatedPath && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="generated-result"
                style={{ textAlign: 'left', background: 'rgba(255, 255, 255, 0.03)', padding: '32px', borderRadius: '16px', border: '1px solid rgba(59, 130, 246, 0.3)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '24px', color: '#60a5fa' }}>{generatedPath.title}</h3>
                  <span style={{ padding: '4px 12px', background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', borderRadius: '100px', fontSize: '12px', fontWeight: 'bold' }}>
                    5 Modules • 40 Hours
                  </span>
                </div>
                
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.1 } }
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                >
                  {generatedPath.modules.map((mod, index) => (
                    <motion.div 
                      key={index} 
                      variants={{
                        hidden: { opacity: 0, x: -20 },
                        visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120 } }
                      }}
                      style={{ display: 'flex', gap: '16px', alignItems: 'center', padding: '16px', background: 'rgba(0, 0, 0, 0.2)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}
                      whileHover={{ scale: 1.02, backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
                    >
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa', fontWeight: 'bold' }}>
                        {index + 1}
                      </div>
                      <div style={{ fontWeight: '500' }}>{mod}</div>
                    </motion.div>
                  ))}
                </motion.div>

                <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'center' }}>
                  <RouterLink to="/dashboard" style={{ textDecoration: 'none' }}>
                    <button style={{
                      display: 'flex', alignItems: 'center', gap: '8px', background: 'white', color: 'black', 
                      padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', border: 'none'
                    }}>
                      Start Learning Now <ArrowRight size={18} />
                    </button>
                  </RouterLink>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
      <style>{`
        .premium-input:focus {
          border-color: rgba(59, 130, 246, 0.5) !important;
          background: rgba(0, 0, 0, 0.5) !important;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
        }
        
        .pulse-icon {
          animation: pulse-opacity 2s infinite ease-in-out;
        }
        
        @keyframes pulse-opacity {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default GeneratePath;
