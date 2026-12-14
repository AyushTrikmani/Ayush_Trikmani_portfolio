import { useEffect } from 'react';
import StarfieldButton from './StarfieldButton';

const RagChatbotDetails = ({ onBack }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="project-details-page">
            {/* Header / Navigation */}
            <div className="details-header">
                <div className="container details-nav">
                    <button className="back-btn" onClick={onBack}>
                        <i className="fas fa-arrow-left"></i> Back to Portfolio
                    </button>
                    <div className="details-logo">Personal RAG<span>.</span></div>
                </div>
            </div>

            {/* Hero Section */}
            <section className="details-hero details-hero--rag">
                <div className="container">
                    <div className="hero-badge">CLI RAG Knowledge Assistant</div>
                    <h1>Personal Knowledge-Based RAG</h1>
                    <h2>Python, SentenceTransformers, Pinecone &amp; Groq LLM Pipeline</h2>
                    <p className="lead-text">
                        A CLI-based Retrieval-Augmented Generation assistant in Python that ingests personal and technical project documentation (Markdown and PDFs) into a managed Pinecone dense vector index and answers natural-language questions via a Groq-hosted LLM with grounded context and deterministic source attribution.
                    </p>
                    <div className="meta-stats">
                        <div className="stat-box">
                            <h3>384-Dim</h3>
                            <p>all-MiniLM-L6-v2</p>
                        </div>
                        <div className="stat-box">
                            <h3>261</h3>
                            <p>Indexed Chunks</p>
                        </div>
                        <div className="stat-box">
                            <h3>top_k = 7</h3>
                            <p>Cosine Retrieval</p>
                        </div>
                        <div className="stat-box">
                            <h3>1000 / 150</h3>
                            <p>Chunk / Overlap Chars</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Container */}
            <div className="details-content-container">
                <div className="container">
                    {/* Section 1: Modular Package Architecture */}
                    <div className="details-card-section">
                        <h3 className="details-sec-title">
                            <i className="fas fa-cubes"></i> 1. Modular Pipeline Architecture
                        </h3>
                        <p>
                            Decouples parametric LLM reasoning from non-parametric vector storage across two independent pipelines: an offline batch ingestion pipeline (<code>ingestion/</code>) and an online interactive query pipeline (<code>retrieval/</code> &rarr; <code>generation/</code>).
                        </p>

                        <div className="architecture-grid">
                            <div className="arch-card">
                                <div className="arch-badge client">Document Loader</div>
                                <h4>ingestion/document_loader.py</h4>
                                <p>
                                    Recursively loads UTF-8 <code>.md</code> files and page-by-page <code>.pdf</code> resumes via <code>pypdf</code> from <code>knowledge_base/</code> (excluding <code>metadata/</code>), scrubbing mobile numbers with regex PII redaction.
                                </p>
                            </div>
                            <div className="arch-card">
                                <div className="arch-badge proctor">Text Splitter</div>
                                <h4>ingestion/text_splitter.py</h4>
                                <p>
                                    Greedy sliding-window splitter (<code>CHUNK_SIZE=1000</code>, <code>CHUNK_OVERLAP=150</code>) searching backward in the final 35% of each window for paragraph, line, or word breaks.
                                </p>
                            </div>
                            <div className="arch-card">
                                <div className="arch-badge ml">Local Embedder</div>
                                <h4>ingestion/embedder.py</h4>
                                <p>
                                    Loads <code>sentence-transformers/all-MiniLM-L6-v2</code> locally and encodes document chunks in batches of <code>32</code> into <code>384</code>-dimensional dense NumPy vectors.
                                </p>
                            </div>
                            <div className="arch-card">
                                <div className="arch-badge backend">Vector Store</div>
                                <h4>ingestion/vector_store.py</h4>
                                <p>
                                    Manages the Pinecone v10 schema index <code>ayush-personal-rag</code> (AWS <code>us-east-1</code>, cosine metric), strips <code>None</code> metadata, and runs <code>batch_upsert</code> (<code>batch_size=50</code>).
                                </p>
                            </div>
                            <div className="arch-card">
                                <div className="arch-badge admin">Query Retriever</div>
                                <h4>retrieval/retriever.py</h4>
                                <p>
                                    Preprocesses first-person queries (<code>my</code>, <code>i</code>, <code>me</code>, <code>mine</code>), encodes the search string, and queries Pinecone via <code>DenseVectorQuery</code> (<code>top_k=7</code>).
                                </p>
                            </div>
                            <div className="arch-card">
                                <div className="arch-badge mobile">LLM &amp; CLI REPL</div>
                                <h4>generation/llm.py &amp; main.py</h4>
                                <p>
                                    Calls Groq API (<code>openai/gpt-oss-120b</code>) with a 5-rule grounded system prompt, empty-context fallback gate, and deduplicated <code>SOURCES</code> attribution in a terminal REPL.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: End-to-End Ingestion & Query Flows */}
                    <div className="details-card-section">
                        <h3 className="details-sec-title">
                            <i className="fas fa-stream"></i> 2. Ingestion &amp; Query Workflows
                        </h3>
                        <p>
                            Documents are ingested offline into Pinecone namespace <code>personal-knowledge</code> and queried interactively at runtime without model fine-tuning or prompt context stuffing.
                        </p>

                        <div className="api-reference-grid">
                            <div className="api-group">
                                <h4>Offline Ingestion Pipeline</h4>
                                <ul>
                                    <li>Scan <code>knowledge_base/personal/</code> and <code>projects/</code> while skipping <code>metadata/</code> reference tables.</li>
                                    <li>Redact Indian mobile numbers to <code>[PHONE REDACTED]</code> using lookaround regexes that preserve emails.</li>
                                    <li>Split documents into <code>1000</code>-char chunks with <code>150</code>-char overlap and attach <code>chunk_index</code>, <code>total_chunks</code>, and <code>source</code> metadata.</li>
                                    <li>Encode chunks with <code>all-MiniLM-L6-v2</code> and <code>batch_upsert</code> into Pinecone with sequential <code>chunk-XXXX</code> IDs.</li>
                                </ul>
                            </div>
                            <div className="api-group">
                                <h4>Online Retrieval &amp; Generation</h4>
                                <ul>
                                    <li><code>preprocess_query()</code> prepends owner name when first-person pronouns appear so queries match third-person docs.</li>
                                    <li>Embed query into a 384-dim vector and retrieve <code>top_k=7</code> chunks via <code>index.documents.search()</code>.</li>
                                    <li>Assemble <code>&quot;\n\n&quot;</code>-joined context; short-circuit with a safe fallback message if no text chunks are returned.</li>
                                    <li>Generate grounded answers via Groq (<code>openai/gpt-oss-120b</code>) and display deduplicated source filenames.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Technical Configuration & Schema */}
                    <div className="details-card-section">
                        <h3 className="details-sec-title">
                            <i className="fas fa-sliders-h"></i> 3. Configuration &amp; Vector Record Schema
                        </h3>
                        <p>
                            Core runtime parameters and Pinecone v10 Document/Schema metadata fields stored alongside every embedded chunk:
                        </p>
                        <div className="schema-table-container">
                            <table className="schema-table">
                                <thead>
                                    <tr>
                                        <th>Component</th>
                                        <th>Implementation / Value</th>
                                        <th>Purpose</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>LLM Provider &amp; Model</strong></td>
                                        <td><code>Groq</code> &bull; <code>openai/gpt-oss-120b</code></td>
                                        <td>Context-grounded answer synthesis</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Embedding Model</strong></td>
                                        <td><code>all-MiniLM-L6-v2</code> (<code>384-dim</code>)</td>
                                        <td>Local SentenceTransformers encoding (batch <code>32</code>)</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Vector Database</strong></td>
                                        <td>Pinecone <code>ayush-personal-rag</code></td>
                                        <td>Managed AWS <code>us-east-1</code> cosine index (ns: <code>personal-knowledge</code>)</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Chunking Parameters</strong></td>
                                        <td><code>CHUNK_SIZE=1000</code>, <code>OVERLAP=150</code></td>
                                        <td>15% overlap with last-35% boundary separator search</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Document Parsers</strong></td>
                                        <td><code>pypdf==7.2.0</code> &amp; <code>pathlib</code></td>
                                        <td>Page-wise PDF extraction &amp; UTF-8 Markdown loading</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Record Metadata</strong></td>
                                        <td><code>source</code>, <code>source_path</code>, <code>category</code>, <code>file_type</code>, <code>project</code>, <code>page_number</code>, <code>chunk_index</code></td>
                                        <td><code>None</code> keys stripped prior to <code>batch_upsert</code></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section 4: Grounding Guardrails & Engineering Trade-offs */}
                    <div className="details-card-section">
                        <h3 className="details-sec-title">
                            <i className="fas fa-shield-alt"></i> 4. Grounding Guardrails &amp; Engineering Notes
                        </h3>
                        <p>
                            Built with explicit reliability, privacy, and prompt-safety controls, along with documented architectural trade-offs for production scaling:
                        </p>
                        <ul className="modal-list">
                            <li><strong>5-Rule System Prompt &amp; Injection Defense:</strong> Constrains responses to retrieved context, forbids inventing personal or project details, enforces explicit uncertainty when context is missing, and treats context strictly as data rather than instructions.</li>
                            <li><strong>Deterministic Source Attribution:</strong> Deduplicates retrieved <code>source</code> filenames in application code rather than letting the LLM fabricate citations.</li>
                            <li><strong>PII &amp; Null-Safe Ingestion:</strong> Strips mobile numbers prior to embedding and removes <code>None</code> metadata values that Pinecone rejects on upsert.</li>
                            <li><strong>Planned Production Upgrades:</strong> Cosine similarity cutoff thresholding, hybrid dense + BM25 search with cross-encoder reranking, deterministic content-hashed chunk IDs, Markdown header-aware splitting, and FastAPI streaming.</li>
                        </ul>
                    </div>

                    {/* Back Button */}
                    <div style={{ textAlign: 'center', marginTop: '5rem', marginBottom: '2rem' }}>
                        <StarfieldButton
                            onClick={onBack}
                            addIcon={true}
                            icon={{
                                type: "symbol",
                                symbol: "←",
                                size: 16,
                                side: "left"
                            }}
                        >
                            Back to Portfolio
                        </StarfieldButton>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RagChatbotDetails;
