import StarfieldButton from './StarfieldButton';

const Projects = ({ onViewDetails }) => {
    const projectsList = [
        {
            title: 'Job Portal Web Application',
            desc: 'A full-stack job portal (PERN stack) with role-based access for job seekers, recruiters, and admins, supporting job postings, applications, resume uploads, and real-time messaging. Integrated a subscription/payment flow and a Python (FastAPI) microservice for AI-based mock interviews and aptitude test scoring.',
            bannerClass: 'project-banner project-banner-job project-banner-image',
            image: '/upyourjob-preview.png',
            imageAlt: 'UpYourJob job search platform homepage preview',
            iconClass: 'fas fa-briefcase',
            tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Python', 'FastAPI'],
            link: '#',
            btnText: 'Project Details',
            isModal: true,
            detailView: 'job-portal'
        },
        {
            title: 'Personal Knowledge-Based RAG Chatbot',
            desc: 'A CLI-based Retrieval-Augmented Generation (RAG) assistant in Python answering questions from personal and project documentation. Uses pypdf & Markdown ingestion, 1000-char chunking, local all-MiniLM-L6-v2 embeddings (384-dim), Pinecone vector storage (261 chunks), and Groq-hosted LLM responses with source attribution.',
            bannerClass: 'project-banner project-banner-rag',
            image: null,
            imageAlt: 'Personal Knowledge-Based RAG Chatbot architecture',
            iconClass: 'fas fa-robot',
            tags: ['Python', 'Pinecone', 'Sentence Transformers', 'Groq', 'RAG'],
            link: '#',
            btnText: 'View Details',
            isModal: true,
            detailView: 'rag-chatbot'
        },
        {
            title: 'Online Pharmacy & Lab Test Booking Platform',
            desc: 'A MERN stack healthcare platform for medicine browsing and lab test booking with categorized catalogs and test packages. Built workflows for technician assignment, home sample collection tracking, result entry, digital lab reports, and secure admin management of inventory, technicians, and test catalogs.',
            bannerClass: 'project-banner project-banner-pharmacy project-banner-image',
            image: '/swasthya-pharma-preview.png',
            imageAlt: 'Swasthya Pharma homepage preview',
            iconClass: 'fas fa-prescription-bottle-alt',
            tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux'],
            link: 'https://swasthya-pharmacy-and-labs.vercel.app/',
            btnText: 'View Live Site',
            isModal: false
        },
        {
            title: 'Surface Defect Detection for Ceramic Tiles',
            desc: 'An AI-based computer vision system built to identify and classify surface defects from ceramic tile images, supporting automated quality control in Morbi ceramic tile manufacturing units.',
            bannerClass: 'project-banner project-banner-defect project-banner-image',
            image: '/tile-defect-preview.png',
            imageAlt: 'AI Ceramic Tile Inspector app preview',
            iconClass: 'fas fa-eye',
            tags: ['Python', 'OpenCV', 'TensorFlow', 'Streamlit'],
            link: 'https://ceramic-tile-defectoion-check-f7svufrvzpzxwbru3gyeqh.streamlit.app/',
            btnText: 'View Live Demo',
            isModal: false
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title">My <span>Projects</span></h2>
                <div className="projects-grid">
                    {projectsList.map((project, idx) => (
                        <div className="project-card" key={idx}>
                            <div className={project.bannerClass}>
                                {project.image ? (
                                    <img src={project.image} alt={project.imageAlt || project.title} />
                                ) : (
                                    <i className={project.iconClass}></i>
                                )}
                            </div>
                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p>{project.desc}</p>
                                <div className="tech-stack">
                                    {project.tags.map((tag, tIdx) => (
                                        <span key={tIdx}>{tag}</span>
                                    ))}
                                </div>
                                {project.isModal ? (
                                    <StarfieldButton 
                                        onClick={() => onViewDetails(project.detailView)}
                                        style={{ marginTop: '1.2rem' }}
                                        addIcon={true}
                                        icon={{
                                            type: "symbol",
                                            symbol: "→",
                                            size: 16,
                                            side: "right"
                                        }}
                                    >
                                        {project.btnText}
                                    </StarfieldButton>
                                ) : (
                                    <StarfieldButton 
                                        link={project.link} 
                                        newTab={true}
                                        style={{ marginTop: '1.2rem' }}
                                        addIcon={true}
                                        icon={{
                                            type: "symbol",
                                            symbol: "↗",
                                            size: 16,
                                            side: "right"
                                        }}
                                    >
                                        {project.btnText}
                                    </StarfieldButton>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
