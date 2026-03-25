import React from 'react';

const SkillCard = ({ tool, activeTool, setActiveTool }) => {
    return (
        <div
            className={`tool-card ${activeTool === tool.name ? 'active' : ''}`}
            onClick={() => setActiveTool(tool.name)}
        >
            <div className="tool-logo-wrapper">
                <img src={tool.img} alt={tool.name} className="tool-logo-img" />
            </div>
            <span className="tool-name">{tool.name}</span>

            <div className="tool-progress-container">
                <div className="tool-progress-bar">
                    <div
                        className="tool-progress-fill"
                        style={{ width: `${tool.level}%` }}
                    ></div>
                </div>
                <span className="tool-progress-text">{tool.level}%</span>
            </div>
        </div>
    );
};

export default SkillCard;
