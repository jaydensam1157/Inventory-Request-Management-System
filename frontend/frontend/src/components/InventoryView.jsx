import { useMemo, useState } from 'react';
import { GridIcon, ListIcon, SearchIcon } from './Icons';
import InventoryGrid from './InventoryGrid';
import InventoryTable from './InventoryTable';
import SegmentedControl from './SegmentedControl';

const viewOptions = [
  { value: 'cards', label: 'Cards', icon: <GridIcon size={15} /> },
  { value: 'table', label: 'Table', icon: <ListIcon size={15} /> },
];

const InventoryView = ({ items, onRequest }) => {
  const [view, setView] = useState('cards');
  const [search, setSearch] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  const maxStock = useMemo(() => Math.max(1, ...items.map((item) => item.availableQuantity)), [items]);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return items.filter((item) => {
      if (inStockOnly && item.availableQuantity < 1) return false;
      return item.name.toLowerCase().includes(term);
    });
  }, [items, search, inStockOnly]);

  return (
    <div>
      <div className="toolbar">
        <div className="search-box">
          <SearchIcon size={18} />
          <label htmlFor="inventory-search" className="sr-only">
            Search items
          </label>
          <input
            id="inventory-search"
            type="search"
            placeholder="Search items"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <label className="switch">
          <input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} />
          <span className="switch-track" />
          <span>In stock only</span>
        </label>
        <SegmentedControl options={viewOptions} value={view} onChange={setView} label="Inventory view" />
      </div>
      {view === 'cards' ? (
        <InventoryGrid key="cards" items={visible} maxStock={maxStock} onRequest={onRequest} />
      ) : (
        <InventoryTable key="table" items={visible} maxStock={maxStock} />
      )}
    </div>
  );
};

export default InventoryView;
