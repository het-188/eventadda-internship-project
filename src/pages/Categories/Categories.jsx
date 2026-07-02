import { Link } from 'react-router-dom';
import { Music, Trophy, Laptop, Briefcase, Smile, PenTool, GraduationCap, Tent, Search, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../../constants';
import './Categories.css';

const ICONS = {
  music: Music,
  sports: Trophy,
  technology: Laptop,
  business: Briefcase,
  comedy: Smile,
  workshop: PenTool,
  education: GraduationCap,
  festival: Tent
};

export default function Categories() {
  return (
    <div className="categories-page">
      <div className="container">
        <div className="categories-header">
          <h1 className="categories-title">Browse by Category</h1>
          <p className="categories-subtitle">Explore events based on your interests and passions.</p>
        </div>

        <div className="categories-grid-large">
          {CATEGORIES.map(cat => {
            const Icon = ICONS[cat.id] || Search;
            return (
              <Link key={cat.id} to={`/events?category=${cat.id}`} className="category-card-large">
                <div className="cat-icon-wrapper" style={{ background: cat.color + '15', color: cat.color }}>
                  <Icon size={32} />
                </div>
                <div className="cat-info">
                  <h3 className="cat-name">{cat.name}</h3>
                  <span className="cat-explore">Explore events <ChevronRight size={16} /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
