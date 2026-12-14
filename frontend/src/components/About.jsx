const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <h2 className="section-title">About <span>Me</span></h2>
                <div className="about-content">
                    <div className="about-image">
                        <img src="/myface.png" alt="Ayush Trikmani" />
                    </div>
                    <div className="about-text">
                        <h3>AI & Full-Stack Developer</h3>
                        <p>Computer Engineering graduate with a background in full-stack development and hands-on experience building AI-based applications. Developed a Retrieval-Augmented Generation (RAG) chatbot using Python, Sentence Transformers, Pinecone, and Groq, along with an AI-based scoring microservice and a computer vision project. Interested in building practical AI and Generative AI solutions.</p>
                        
                        <div className="education">
                            <h4>Education</h4>
                            <div className="edu-item">
                                <h5>B.E. Computer Engineering</h5>
                                <p>Ahmedabad Institute of Technology | 2022 - 2026</p>
                                <p>CGPA: 7.49</p>
                            </div>
                            <div className="edu-item" style={{ marginTop: '1.5rem' }}>
                                <h5>Languages Known</h5>
                                <p>Gujarati, Hindi, English</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
