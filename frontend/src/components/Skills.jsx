import React from 'react';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Programming & Frontend',
            icon: 'fas fa-laptop-code',
            skills: ['Python', 'JavaScript', 'HTML', 'CSS', 'React.js']
        },
        {
            title: 'Databases',
            icon: 'fas fa-database',
            skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Pinecone (Vector DB)']
        },
        {
            title: 'AI & Generative AI',
            icon: 'fas fa-robot',
            skills: ['RAG', 'Prompt Engineering', 'Sentence Transformers']
        },
        {
            title: 'Automation & Tools',
            icon: 'fas fa-tools',
            skills: ['n8n', 'Git', 'GitHub']
        },
        {
            title: 'Soft Skills',
            icon: 'fas fa-brain',
            skills: ['Communication', 'Time Management', 'Problem Solving & Critical Thinking']
        }
    ];

    return (
        <section id="skills" className="skills">
            <div className="container">
                <h2 className="section-title">My <span>Skills</span></h2>
                <div className="skills-grid">
                    {skillCategories.map((cat, idx) => (
                        <div className="skill-card" key={idx}>
                            <div className="skill-header">
                                <i className={cat.icon} aria-hidden="true"></i>
                                <h3>{cat.title}</h3>
                            </div>
                            <div className="skills-list-badges">
                                {cat.skills.map((skill, sIdx) => (
                                    <span className="skill-badge" key={sIdx}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
