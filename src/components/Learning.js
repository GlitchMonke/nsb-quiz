import React, { useState } from 'react';
import '../styles/Learning.css';

function Learning({ data }) {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [expandedTopic, setExpandedTopic] = useState(null);

  const learningGuides = data.learningGuides || {};
  const categories = data.metadata.categories;

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
    setExpandedTopic(null);
  };

  const toggleTopic = (topic) => {
    setExpandedTopic(expandedTopic === topic ? null : topic);
  };

  return (
    <div className="learning-container">
      <div className="learning-header">
        <h2>📚 Science Learning Guides</h2>
        <p>Study guides for each NSB subject to help you master the material</p>
      </div>

      <div className="learning-guides">
        {categories.map(category => {
          const guide = learningGuides[category];
          if (!guide) return null;

          return (
            <div key={category} className="learning-section">
              <button
                className={`category-header ${expandedCategory === category ? 'expanded' : ''}`}
                onClick={() => toggleCategory(category)}
              >
                <span className="expand-icon">{expandedCategory === category ? '▼' : '▶'}</span>
                <h3>{category}</h3>
              </button>

              {expandedCategory === category && (
                <div className="category-content">
                  <p className="category-description">{guide.description}</p>

                  <div className="topics">
                    {guide.topics.map((topic, idx) => (
                      <div key={idx} className="topic">
                        <button
                          className={`topic-header ${expandedTopic === `${category}-${idx}` ? 'expanded' : ''}`}
                          onClick={() => toggleTopic(`${category}-${idx}`)}
                        >
                          <span className="expand-icon">
                            {expandedTopic === `${category}-${idx}` ? '▼' : '▶'}
                          </span>
                          <h4>{topic.name}</h4>
                        </button>

                        {expandedTopic === `${category}-${idx}` && (
                          <div className="topic-content">
                            <p>{topic.content}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="learning-tips">
        <h3>💡 Study Tips</h3>
        <ul>
          <li><strong>Read actively:</strong> Take notes as you read the learning guides</li>
          <li><strong>Use mnemonics:</strong> Create memory tricks to remember key concepts</li>
          <li><strong>Practice regularly:</strong> Take the quiz multiple times to reinforce learning</li>
          <li><strong>Understand, don't just memorize:</strong> Focus on why things work, not just facts</li>
          <li><strong>Connect concepts:</strong> See how ideas relate to each other across subjects</li>
          <li><strong>Ask questions:</strong> If something doesn't make sense, research it further</li>
        </ul>
      </div>
    </div>
  );
}

export default Learning;
