import { useState } from 'react';

const InventoryTable = ({ items }) => {
  const [search, setSearch] = useState('');

  const visible = items.filter((item) => item.name.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div>
      <div className="toolbar">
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
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Description</th>
              <th>Available Quantity</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 && (
              <tr>
                <td colSpan="3" className="empty">
                  No items found
                </td>
              </tr>
            )}
            {visible.map((item) => (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.description || '-'}</td>
                <td>
                  {item.availableQuantity}
                  {item.availableQuantity === 0 && <span className="badge badge-rejected stock-badge">Out of stock</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;
