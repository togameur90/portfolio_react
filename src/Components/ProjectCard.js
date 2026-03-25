import React, { useState, useEffect, useRef } from 'react';

const isYouTube = (src) =>
    typeof src === 'string' && (src.includes('youtube.com') || src.includes('youtu.be'));

const isPDF = (src) =>
    typeof src === 'string' && src.toLowerCase().includes('.pdf');

const isImageSrc = (src) =>
    typeof src === 'string' && /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i.test(src);

const getLinkConfig = (link, img) => {
    if (isYouTube(link)) {
        return { label: 'Voir la vidéo', type: 'youtube', href: link };
    }
    if (isPDF(link)) {
        return { label: 'Voir le PDF', type: 'pdf', href: link };
    }
    if (isPDF(img)) {
        return { label: 'Voir le PDF', type: 'pdf', href: img };
    }
    if (isImageSrc(img)) {
        return { label: "Voir l'image", type: 'image', href: img };
    }
    return null;
};

const PdfThumbnail = ({ pdfSrc, alt }) => {
    const canvasRef = useRef(null);
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const renderPDF = async () => {
            try {
                if (!window.pdfjsLib) {
                    await new Promise((resolve, reject) => {
                        const script = document.createElement('script');
                        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
                        script.onload = resolve;
                        script.onerror = reject;
                        document.head.appendChild(script);
                    });
                    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
                        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                }

                const pdf = await window.pdfjsLib.getDocument({
                    url: pdfSrc,
                    disableFontFace: true,
                    cMapUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/',
                    cMapPacked: true,
                }).promise;
                if (cancelled) return;

                const page = await pdf.getPage(1);
                if (cancelled) return;

                const canvas = canvasRef.current;
                if (!canvas) return;

                const desiredWidth = 400;
                const viewport = page.getViewport({ scale: 1 });
                const scale = desiredWidth / viewport.width;
                const scaledViewport = page.getViewport({ scale });

                canvas.width = scaledViewport.width;
                canvas.height = scaledViewport.height;

                await page.render({
                    canvasContext: canvas.getContext('2d'),
                    intent: 'print',
                    viewport: scaledViewport,
                }).promise;

                if (!cancelled) setLoaded(true);
            } catch (e) {
                if (!cancelled) setError(true);
            }
        };

        renderPDF();
        return () => { cancelled = true; };
    }, [pdfSrc]);

    if (error) {
        return (
            <div className="pdf-thumbnail-fallback">
                <span>📄</span>
                <p>Aperçu indisponible</p>
            </div>
        );
    }

    return (
        <div className="pdf-thumbnail-wrapper">
            {!loaded && (
                <div className="pdf-thumbnail-loading">
                    <span>Chargement…</span>
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="pdf-thumbnail-canvas"
                style={{ opacity: loaded ? 1 : 0 }}
                aria-label={alt}
            />
        </div>
    );
};

const ProjectThumbnail = ({ img, title }) => {
    if (isPDF(img)) {
        return <PdfThumbnail pdfSrc={img} alt={title} />;
    }
    return <img src={img} alt={title} className="project-image" />;
};

const ProjectActionButton = ({ project }) => {
    const config = getLinkConfig(project.link, project.img);

    if (!config) return null;

    return (
        <a
            href={config.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-link project-link--${config.type}`}
        >
            {config.label} <span className="arrow">→</span>
        </a>
    );
};

const ProjectCard = ({ project }) => {
    return (
        <div className="project-card">
            <div className="project-image-container">
                <ProjectThumbnail img={project.img} title={project.title} />
                <div className="project-overlay">
                    <span className="project-overlay-text">Découvrir</span>
                </div>
            </div>

            <div className="project-content">
                <div className="project-tags">
                    {project.tags.map((tag, i) => (
                        <span key={i} className="project-tag">{tag}</span>
                    ))}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>

                <ProjectActionButton project={project} />
            </div>
        </div>
    );
};

export default ProjectCard;
