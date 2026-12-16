import { PackageIcon, SearchIcon } from './Icons';
import EmptyState from './EmptyState';
import StockBar from './StockBar';

const InventoryTable = ({ items, maxStock }) => (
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
        {items.length === 0 && (
          <tr>
            <td colSpan="3">
              <EmptyState icon={<SearchIcon size={28} />} title="No items found" text="Try a different search or filter." />
            </td>
          </tr>
        )}
        {items.map((item, index) => (
          <tr key={item._id} style={{ '--i': Math.min(index, 14) }}>
            <td>
              <div className="cell-item">
                <span className="item-icon item-icon-sm">
                  <PackageIcon size={16} />
                </span>
                <strong>{item.name}</strong>
              </div>
            </td>
            <td className="muted-cell">{item.description || '-'}</td>
            <td>
              <div className="qty-cell">
                <strong>{item.availableQuantity}</strong>
                <StockBar value={item.availableQuantity} max={maxStock} />
                {item.availableQuantity === 0 && (
                  <span className="status status-rejected">
                    <i className="dot" />
                    Out of stock
                  </span>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default InventoryTable;
