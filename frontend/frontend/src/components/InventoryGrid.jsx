import { AnimatePresence, motion } from 'framer-motion';
import { PackageIcon, SearchIcon, SendIcon } from './Icons';
import EmptyState from './EmptyState';
import StockBar from './StockBar';

const InventoryGrid = ({ items, maxStock, onRequest }) => {
  if (items.length === 0) {
    return <EmptyState icon={<SearchIcon size={28} />} title="No items found" text="Try a different search or filter." />;
  }

  return (
    <div className="item-grid">
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((item, index) => (
          <motion.div
            key={item._id}
            layout
            initial={{ opacity: 0, scale: 0.6, y: 40, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.6, rotate: 4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          >
            <article className="card item-card tilt" style={{ '--i': Math.min(index, 11) }}>
              <div className="item-top">
                <span className="item-icon">
                  <PackageIcon size={20} />
                </span>
                {item.availableQuantity === 0 && (
                  <span className="status status-rejected">
                    <i className="dot" />
                    Out of stock
                  </span>
                )}
              </div>
              <h3>{item.name}</h3>
              <p className="item-desc">{item.description || 'No description'}</p>
              <div className="item-stock">
                <span className="qty-label">Available Quantity</span>
                <strong className="qty-big">{item.availableQuantity}</strong>
              </div>
              <StockBar value={item.availableQuantity} max={maxStock} />
              {onRequest && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm btn-block"
                  disabled={item.availableQuantity === 0}
                  onClick={() => onRequest(item._id)}
                >
                  <SendIcon size={14} />
                  Request
                </button>
              )}
            </article>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default InventoryGrid;
