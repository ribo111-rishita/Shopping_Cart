import React from 'react';
import { BookOpen, TrendingUp, Users } from 'lucide-react';
import { motion } from 'motion/react';

const Features = () => {
    const cards = [
        {
            icon: <BookOpen size={32} className="feature-card-icon" />,
            title: "Curated Paths",
            description: "We eliminate the noise. Get hand-picked, high-quality resources structured in a logical sequence so you never wonder what to learn next."
        },
        {
            icon: <TrendingUp size={32} className="feature-card-icon" />,
            title: "Track Progress",
            description: "Visualize your growth. Interactive dashboards keep you motivated by showing exactly how far you've come and what's left to master."
        },
        {
            icon: <Users size={32} className="feature-card-icon" />,
            title: "Community Support",
            description: "Never learn alone. Join dedicated cohorts, participate in study groups, and get block-breaking help from peers and mentors."
        }
    ];

    return (
        <section id="features" className="features-section">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Everything you need to master any subject</h2>
                    <p className="section-subtitle">
                        A comprehensive toolset designed around exactly how humans learn best. No fluff, just results.
                    </p>
                </motion.div>

                <div className="features-grid">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            className={`feature-card glass-premium ${index === 0 ? 'span-2' : ''}`}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: 0.15 * index, type: 'spring', stiffness: 120, damping: 14 }}
                        >
                            <div className="feature-icon-wrapper">
                                {card.icon}
                            </div>
                            <div className="feature-content">
                                <h3 className="feature-card-title">{card.title}</h3>
                                <p className="feature-card-desc">{card.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        .features-section {
          background-color: var(--bg-main);
          padding: 120px 0;
          position: relative;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          margin-top: 64px;
        }

        .feature-card {
          padding: 40px;
          display: flex;
          flex-direction: column;
        }
        
        .feature-card.span-2 {
          grid-column: span 2;
          flex-direction: row;
          align-items: center;
          gap: 40px;
        }

        .feature-icon-wrapper {
          width: 64px;
          height: 64px;
          flex-shrink: 0;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          color: var(--accent-blue);
        }
        
        .feature-card.span-2 .feature-icon-wrapper {
          margin-bottom: 0;
          width: 80px;
          height: 80px;
        }
        
        .feature-card.span-2 .feature-card-title {
          font-size: 28px;
        }

        .feature-card-title {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 16px;
          color: white;
        }

        .feature-card-desc {
          font-size: 15px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .feature-card.span-2 {
            grid-column: span 2;
          }
        }

        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
            max-width: 500px;
            margin-left: auto;
            margin-right: auto;
          }
        }
      `}</style>
        </section>
    );
};

export default Features;
