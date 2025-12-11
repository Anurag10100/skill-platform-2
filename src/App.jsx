import { useState, useEffect } from 'react';

// Category colors
const categoryColors = {
  'Content Creation': { bg: '#EEF2FF', border: '#6366F1', text: '#4338CA' },
  'Content Transformation': { bg: '#FEF3C7', border: '#F59E0B', text: '#B45309' },
  'Event & Conference': { bg: '#DCFCE7', border: '#22C55E', text: '#15803D' },
  'Planning & Research': { bg: '#FCE7F3', border: '#EC4899', text: '#BE185D' },
  'Quality & Organization': { bg: '#E0E7FF', border: '#8B5CF6', text: '#6D28D9' },
};

function App() {
  const [skills, setSkills] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [input, setInput] = useState('');
  const [additionalContext, setAdditionalContext] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [usage, setUsage] = useState(null);
  const [showContextField, setShowContextField] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await fetch('/api/skills');
      const data = await response.json();
      setSkills(data);
    } catch (err) {
      setError('Failed to load skills');
    }
  };

  const executeSkill = async () => {
    if (!selectedSkill || !input.trim()) {
      setError('Please select a skill and provide input');
      return;
    }

    setLoading(true);
    setError('');
    setOutput('');
    setUsage(null);

    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillId: selectedSkill.id,
          input,
          additionalContext: showContextField ? additionalContext : '',
        }),
      });

      const data = await response.json();

      if (data.success) {
        setOutput(data.output);
        setUsage(data.usage);
      } else {
        setError(data.error || 'Failed to execute skill');
      }
    } catch (err) {
      setError('Failed to connect to API');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadOutput = () => {
    const blob = new Blob([output], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedSkill?.name?.replace(/\s+/g, '-').toLowerCase() || 'output'}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const categories = ['All', ...new Set(skills.map((s) => s.category))];

  const filteredSkills = skills.filter((skill) => {
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedSkills = filteredSkills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <h1>Elets Skills Platform</h1>
          </div>
          <p className="tagline">AI-powered content tools for your editorial team</p>
        </div>
      </header>

      <main className="main">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Select a Skill</h2>
            <input
              type="text"
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Category Filter */}
          <div className="category-filter">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Skills List */}
          <div className="skills-list">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category} className="skill-group">
                <h3
                  className="skill-group-title"
                  style={{
                    color: categoryColors[category]?.text || '#374151',
                    borderLeftColor: categoryColors[category]?.border || '#9CA3AF',
                  }}
                >
                  {category}
                </h3>
                {categorySkills.map((skill) => (
                  <button
                    key={skill.id}
                    className={`skill-btn ${selectedSkill?.id === skill.id ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedSkill(skill);
                      setOutput('');
                      setError('');
                    }}
                    style={{
                      backgroundColor:
                        selectedSkill?.id === skill.id
                          ? categoryColors[category]?.bg
                          : 'transparent',
                      borderColor:
                        selectedSkill?.id === skill.id
                          ? categoryColors[category]?.border
                          : 'transparent',
                    }}
                  >
                    <span className="skill-icon">{skill.icon}</span>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-desc">{skill.description}</span>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <section className="content">
          {selectedSkill ? (
            <>
              {/* Selected Skill Header */}
              <div
                className="skill-header"
                style={{
                  backgroundColor: categoryColors[selectedSkill.category]?.bg,
                  borderColor: categoryColors[selectedSkill.category]?.border,
                }}
              >
                <span className="skill-header-icon">{selectedSkill.icon}</span>
                <div>
                  <h2>{selectedSkill.name}</h2>
                  <p>{selectedSkill.description}</p>
                </div>
              </div>

              {/* Input Section */}
              <div className="input-section">
                <label>{selectedSkill.inputLabel || 'Input'}</label>
                <textarea
                  placeholder={selectedSkill.inputPlaceholder || 'Enter your content here...'}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  rows={8}
                />

                <button
                  className="context-toggle"
                  onClick={() => setShowContextField(!showContextField)}
                >
                  {showContextField ? '− Hide' : '+ Add'} Additional Context
                </button>

                {showContextField && (
                  <textarea
                    placeholder="Add any additional context, style preferences, or specific requirements..."
                    value={additionalContext}
                    onChange={(e) => setAdditionalContext(e.target.value)}
                    rows={3}
                    className="context-input"
                  />
                )}

                <button
                  className="execute-btn"
                  onClick={executeSkill}
                  disabled={loading || !input.trim()}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Generating...
                    </>
                  ) : (
                    <>
                      <span>⚡</span>
                      Generate Content
                    </>
                  )}
                </button>
              </div>

              {/* Error Display */}
              {error && <div className="error-box">{error}</div>}

              {/* Output Section */}
              {output && (
                <div className="output-section">
                  <div className="output-header">
                    <h3>Generated Content</h3>
                    <div className="output-actions">
                      {usage && (
                        <span className="usage-info">
                          {usage.inputTokens + usage.outputTokens} tokens
                        </span>
                      )}
                      <button onClick={copyToClipboard} className="action-btn">
                        {copied ? '✓ Copied!' : '📋 Copy'}
                      </button>
                      <button onClick={downloadOutput} className="action-btn">
                        ⬇️ Download
                      </button>
                    </div>
                  </div>
                  <div className="output-content">
                    <pre>{output}</pre>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Empty State */
            <div className="empty-state">
              <div className="empty-icon">🎯</div>
              <h2>Select a Skill to Get Started</h2>
              <p>Choose from 23 specialized content skills designed for Elets Technomedia</p>
              <div className="feature-grid">
                <div className="feature">
                  <span>📝</span>
                  <h4>Content Creation</h4>
                  <p>Articles, case studies, reports</p>
                </div>
                <div className="feature">
                  <span>🔄</span>
                  <h4>Transformation</h4>
                  <p>PR to story, video to article</p>
                </div>
                <div className="feature">
                  <span>🎪</span>
                  <h4>Events</h4>
                  <p>Coverage, bios, campaigns</p>
                </div>
                <div className="feature">
                  <span>✅</span>
                  <h4>Quality</h4>
                  <p>Fact-check, tagging, consistency</p>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
