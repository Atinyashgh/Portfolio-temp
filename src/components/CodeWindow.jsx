import React from 'react';
import { Terminal } from './Icons';

export default function CodeWindow() {
  return (
    <div className="code-window">
      <div className="code-header">
        <div className="code-dots">
          <span className="dot dot-red"></span>
          <span className="dot dot-yellow"></span>
          <span className="dot dot-green"></span>
        </div>
        <div className="code-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Terminal size={14} /> developer.js
        </div>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="code-body">
        <div>
          <span className="code-keyword">const</span> <span className="code-variable">developer</span> = &#123;
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">name</span>: <span className="code-string">"Atin Yash"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">role</span>: <span className="code-string">"CSE Student"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">college</span>: <span className="code-string">"SRMIST, Ramapuram"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">year</span>: <span className="code-number">2</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">tagline</span>: <span className="code-string">"Turning 'What if?' into 'Let's build it.'"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">status</span>: <span className="code-string">"Building & Exploring"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">interests</span>: [
        </div>
        <div style={{ paddingLeft: '2.5rem' }}>
          <span className="code-string">"AI & ML"</span>, <span className="code-string">"Software Engineering"</span>, <span className="code-string">"Web Development"</span>
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          ]
        </div>
        <div>&#125;;</div>
        <div style={{ marginTop: '0.5rem' }}>
          <span className="code-comment">// Ready to solve real-world problems</span>
        </div>
      </div>
    </div>
  );
}
