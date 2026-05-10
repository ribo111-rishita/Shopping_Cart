import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Lightbulb, Trophy, Users, CheckCircle2, Star } from 'lucide-react';

const CaseStudy = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="case-study" className="case-study-section">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Why we built Pathway</h2>
                    <p className="section-subtitle">
                        The journey from unstructured chaos to measurable learning success.
                    </p>
                </motion.div>

                <motion.div
                    className="narrative-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {/* Part 1: The Problem */}
                    <motion.div className="narrative-card" variants={itemVariants}>
                        <div className="card-icon problem-icon">
                            <AlertCircle size={24} />
                        </div>
                        <h3 className="card-title">1. The Problem</h3>
                        <p className="card-text">
                            Learners drown in unstructured online content. With endless tutorials and no clear direction, the vast majority of self-taught students get stuck in "tutorial hell" and abandon their goals.
                        </p>
                    </motion.div>

                    {/* Part 2: The Insight */}
                    <motion.div className="narrative-card" variants={itemVariants}>
                        <div className="card-icon insight-icon">
                            <Lightbulb size={24} />
                        </div>
                        <h3 className="card-title">2. The Insight</h3>
                        <p className="card-text">
                            Structured paths with progress tracking double completion rates. When learners know exactly what to study next and can visually see their progress, motivation and accountability soar.
                        </p>
                    </motion.div>

                    {/* Part 3: The Outcome */}
                    <motion.div className="narrative-card outcome-card" variants={itemVariants}>
                        <div className="card-icon outcome-icon">
                            <Trophy size={24} />
                        </div>
                        <h3 className="card-title">3. The Outcome</h3>
                        <p className="card-text mb-4">
                            Real results for thousands of dedicated learners.
                        </p>
                        <div className="stats-container">
                            <div className="stat-item">
                                <Users size={18} className="stat-icon" />
                                <div className="stat-details">
                                    <span className="stat-value">10,000+</span>
                                    <span className="stat-label">Learners</span>
                                </div>
                            </div>
                            <div className="stat-item">
                                <CheckCircle2 size={18} className="stat-icon" />
                                <div className="stat-details">
                                    <span className="stat-value">87%</span>
                                    <span className="stat-label">Completion</span>
                                </div>
                            </div>
                            <div className="stat-item">
                                <Star size={18} className="stat-icon" />
                                <div className="stat-details">
                                    <span className="stat-value">4.8</span>
                                    <span className="stat-label">Avg Rating</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <style>{`
                .case-study-section {
                    background-color: var(--bg-main);
                    padding: 120px 0;
                    position: relative;
                }

                /* Optional subtle background glow for visual interest */
                .case-study-section::before {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 80%;
                    height: 80%;
                    background: radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%);
                    pointer-events: none;
                    z-index: 0;
                }

                .case-study-section .container {
                    position: relative;
                    z-index: 1;
                }

                .narrative-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 32px;
                    margin-top: 64px;
                }

                .narrative-card {
                    background-color: var(--bg-card);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 20px;
                    padding: 40px;
                    display: flex;
                    flex-direction: column;
                    transition: transform 0.3s ease, border-color 0.3s ease;
                }

                .narrative-card:hover {
                    transform: translateY(-5px);
                    border-color: rgba(255, 255, 255, 0.1);
                }

                .card-icon {
                    width: 56px;
                    height: 56px;
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 24px;
                }

                .problem-icon {
                    background-color: rgba(239, 68, 68, 0.1);
                    color: #ef4444; /* red-500 */
                }

                .insight-icon {
                    background-color: rgba(245, 158, 11, 0.1);
                    color: #f59e0b; /* amber-500 */
                }

                .outcome-icon {
                    background-color: rgba(16, 185, 129, 0.1);
                    color: #10b981; /* emerald-500 */
                }

                .card-title {
                    font-size: 22px;
                    font-weight: 700;
                    color: white;
                    margin-bottom: 16px;
                }

                .card-text {
                    font-size: 16px;
                    line-height: 1.6;
                    color: var(--text-secondary);
                    flex-grow: 1;
                }

                .mb-4 {
                    margin-bottom: 24px;
                }

                .stats-container {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    margin-top: auto;
                }

                .stat-item {
                    display: flex;
                    align-items: center;
                    background-color: rgba(255, 255, 255, 0.03);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    padding: 12px 16px;
                    border-radius: 12px;
                    gap: 16px;
                }

                .stat-icon {
                    color: var(--accent-blue);
                }

                .stat-details {
                    display: flex;
                    flex-direction: column;
                }

                .stat-value {
                    font-size: 18px;
                    font-weight: 700;
                    color: white;
                    line-height: 1.2;
                }

                .stat-label {
                    font-size: 13px;
                    color: var(--text-secondary);
                }

                @media (max-width: 1024px) {
                    .narrative-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                    .outcome-card {
                        grid-column: span 2;
                    }
                    .stats-container {
                        flex-direction: row;
                        justify-content: space-between;
                    }
                    .stat-item {
                        flex: 1;
                    }
                }

                @media (max-width: 768px) {
                    .narrative-grid {
                        grid-template-columns: 1fr;
                    }
                    .outcome-card {
                        grid-column: span 1;
                    }
                    .stats-container {
                        flex-direction: column;
                    }
                }
            `}</style>
        </section>
    );
};

export default CaseStudy;
