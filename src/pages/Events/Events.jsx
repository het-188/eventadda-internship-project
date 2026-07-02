import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid3X3, List, X } from 'lucide-react';
import { api } from '../../services/api';
import EventCard from '../../components/EventCard/EventCard';
import Button from '../../components/Button/Button';
import Pagination from '../../components/Pagination/Pagination';
import EmptyState from '../../components/EmptyState/EmptyState';
import { EventCardSkeleton } from '../../components/Loader/Loader';
import { CATEGORIES, CITIES, SORT_OPTIONS, PRICE_RANGES } from '../../constants';
import { useDebounce } from '../../hooks';
import './Events.css';

const PER_PAGE = 8;

export default function Events() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'date-asc');
  const [priceRange, setPriceRange] = useState('');
  const [page, setPage] = useState(1);
  const [view, setView] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    setLoading(true);
    const filters = { search: debouncedSearch, category, city, sort };
    if (priceRange) {
      const pr = PRICE_RANGES.find(p => p.value === priceRange);
      if (pr) filters.priceRange = { min: pr.min, max: pr.max };
    }
    api.getEvents(filters).then(data => { setEvents(data); setLoading(false); setPage(1); });
  }, [debouncedSearch, category, city, sort, priceRange]);

  const totalPages = Math.ceil(events.length / PER_PAGE);
  const paginated = events.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const activeFilters = [category, city, priceRange].filter(Boolean).length;

  const clearFilters = () => { setCategory(''); setCity(''); setPriceRange(''); setSearch(''); };

  return (
    <div className="events-page">
      <div className="container">
        <div className="events-header">
          <h1 className="events-title">Events</h1>
          <p className="events-count">{loading ? '...' : `${events.length} events found`}</p>
        </div>

        {/* Search & Controls */}
        <div className="events-controls">
          <div className="events-search">
            <Search size={18} className="events-search-icon" />
            <input type="text" placeholder="Search events..." value={search}
              onChange={e => setSearch(e.target.value)} className="events-search-input" />
            {search && <button className="events-search-clear" onClick={() => setSearch('')}><X size={16} /></button>}
          </div>
          <div className="events-control-right">
            <button className={`filter-toggle ${showFilters ? 'active' : ''}`} onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal size={16} /> Filters {activeFilters > 0 && <span className="filter-count">{activeFilters}</span>}
            </button>
            <select className="events-sort" value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort events">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <div className="view-toggle">
              <button className={`view-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')} aria-label="Grid view"><Grid3X3 size={16} /></button>
              <button className={`view-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')} aria-label="List view"><List size={16} /></button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="filters-panel">
            <div className="filter-group">
              <label className="filter-label">Category</label>
              <select className="filter-select" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="">All Categories</option>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label className="filter-label">City</label>
              <select className="filter-select" value={city} onChange={e => setCity(e.target.value)}>
                <option value="">All Cities</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label className="filter-label">Price</label>
              <select className="filter-select" value={priceRange} onChange={e => setPriceRange(e.target.value)}>
                <option value="">Any Price</option>
                {PRICE_RANGES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
            </div>
            {activeFilters > 0 && <Button variant="ghost" size="sm" onClick={clearFilters}><X size={14} /> Clear all</Button>}
          </div>
        )}

        {/* Active filter chips */}
        {activeFilters > 0 && (
          <div className="active-filters">
            {category && <span className="filter-chip">{CATEGORIES.find(c=>c.id===category)?.name} <button onClick={() => setCategory('')}><X size={12} /></button></span>}
            {city && <span className="filter-chip">{city} <button onClick={() => setCity('')}><X size={12} /></button></span>}
            {priceRange && <span className="filter-chip">{PRICE_RANGES.find(p=>p.value===priceRange)?.label} <button onClick={() => setPriceRange('')}><X size={12} /></button></span>}
          </div>
        )}

        {/* Results */}
        {loading ? (
          <div className={`events-results ${view === 'list' ? 'events-list' : ''}`}>
            {Array(PER_PAGE).fill(0).map((_, i) => <EventCardSkeleton key={i} />)}
          </div>
        ) : paginated.length === 0 ? (
          <EmptyState title="No events found" message="Try adjusting your search or filters to find what you're looking for."
            actionLabel="Clear Filters" onAction={clearFilters} />
        ) : (
          <>
            <div className={`events-results ${view === 'list' ? 'events-list' : ''}`}>
              {paginated.map(event => <EventCard key={event.id} event={event} onBookmark={() => {}} />)}
            </div>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
