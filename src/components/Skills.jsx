import React from 'react';
import { 
  Code2, Cpu, Terminal, Layout, Database, BrainCircuit, 
  Palette, FileCode, Sparkles, Bot, Globe, Network, 
  BarChart3, Table, Rocket
} from './Icons';
import { activeSkills, exploringSkills } from '../data/skills';

export default function Skills() {
  const iconMap = {
    Code2: Code2,
    Cpu: Cpu,
    Terminal: Terminal,
    Layout: Layout,
    Database: Database,
    BrainCircuit: BrainCircuit,
    Palette: Palette,
    FileCode: FileCode,
    Sparkles: Sparkles,
    Bot: Bot,
    Globe: Globe,
    Network: Network,
    BarChart3: BarChart3,
    Table: Table
  };

  const renderIcon = (iconName) => {
    const IconComp = iconMap[iconName] || Code2;
    return <IconComp size={20} />;
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Code2 size={14} />
            <span>Skills & Interests</span>
          </div>
          <h2 className="section-title">Technical Toolset & Explorations</h2>
          <p className="section-subtitle">
            A snapshot of languages, tools, and computer science concepts I work with and am currently mastering.
          </p>
        </div>

        {/* Active Skills Block */}
        <div className="skills-block">
          <h3 className="skills-block-title">
            <Code2 size={22} style={{ color: 'var(--accent-color)' }} />
            Active Skills
          </h3>

          <div className="active-skills-grid">
            {activeSkills.map((skill) => (
              <div key={skill.name} className="skill-card">
                <div className="skill-icon-wrapper">
                  {renderIcon(skill.icon)}
                </div>
                <div>
                  <div className="skill-name">{skill.name}</div>
                  <div className="skill-category">{skill.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Currently Exploring Block */}
        <div className="skills-block" style={{ marginBottom: 0 }}>
          <h3 className="skills-block-title">
            <Rocket size={22} style={{ color: 'var(--accent-color)' }} />
            Currently Exploring
          </h3>

          <div className="exploring-grid">
            {exploringSkills.map((item) => (
              <div key={item.name} className="exploring-card">
                <div className="exploring-card-header">
                  <div className="exploring-icon">
                    {renderIcon(item.icon)}
                  </div>
                  <div className="exploring-title">{item.name}</div>
                </div>
                <p className="exploring-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
