import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './Accordion.css';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div key={i} className={`accordion-item ${openIndex === i ? 'accordion-open' : ''}`}>
          <button className="accordion-trigger" onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}>
            <span>{item.q || item.title}</span>
            <ChevronDown size={18} className="accordion-chevron" />
          </button>
          <div className="accordion-content">
            <div className="accordion-body">{item.a || item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
