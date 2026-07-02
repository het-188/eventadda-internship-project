import { useState } from 'react';
import './Tabs.css';

export default function Tabs({ tabs, defaultTab, onChange }) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id);
  const handleClick = (id) => { setActive(id); onChange?.(id); };
  const activeTab = tabs.find(t => t.id === active);

  return (
    <div className="tabs">
      <div className="tabs-list" role="tablist">
        {tabs.map(tab => (
          <button key={tab.id} role="tab" aria-selected={active === tab.id}
            className={`tab-btn ${active === tab.id ? 'tab-active' : ''}`}
            onClick={() => handleClick(tab.id)}>
            {tab.label}
            {tab.count !== undefined && <span className="tab-count">{tab.count}</span>}
          </button>
        ))}
      </div>
      {activeTab?.content && <div className="tabs-panel" role="tabpanel">{activeTab.content}</div>}
    </div>
  );
}
