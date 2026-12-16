import { formatDate } from '../utils/format';
import EmptyState from './EmptyState';
import { CheckIcon, InboxIcon, XIcon } from './Icons';
import StatusBadge from './StatusBadge';

const RequestsTable = ({ requests, admin = false, remarks = {}, onRemarksChange, onDecide, busyId, flashId }) => {
  const columns = admin ? 7 : 5;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {admin && <th>Requested By</th>}
            <th>Item</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Requested On</th>
            <th>Remarks</th>
            {admin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 && (
            <tr>
              <td colSpan={columns}>
                <EmptyState icon={<InboxIcon size={28} />} title="No requests found" text="New requests will show up here." />
              </td>
            </tr>
          )}
          {requests.map((request, index) => {
            const pending = request.status === 'PENDING';
            const busy = busyId === request._id;
            return (
              <tr
                key={request._id}
                className={flashId === request._id ? 'row-flash' : ''}
                style={{ '--i': Math.min(index, 14) }}
              >
                {admin && (
                  <td>
                    {request.requester ? (
                      <div className="cell-user">
                        <span className="avatar avatar-sm">{request.requester.username.charAt(0)}</span>
                        <div>
                          <div className="cell-strong">{request.requester.username}</div>
                          <div className="muted">{request.requester.email}</div>
                        </div>
                      </div>
                    ) : (
                      '-'
                    )}
                  </td>
                )}
                <td className="cell-strong">{request.item ? request.item.name : 'Deleted item'}</td>
                <td>
                  <span className="qty-pill">{request.quantity}</span>
                </td>
                <td>
                  <StatusBadge status={request.status} />
                </td>
                <td className="muted-cell">{formatDate(request.createdAt)}</td>
                <td>
                  {admin && pending ? (
                    <input
                      type="text"
                      className="remarks-input"
                      aria-label="Remarks"
                      placeholder="Optional remarks"
                      value={remarks[request._id] || ''}
                      onChange={(event) => onRemarksChange(request._id, event.target.value)}
                    />
                  ) : (
                    <span className="muted-cell">{request.remarks || '-'}</span>
                  )}
                </td>
                {admin && (
                  <td>
                    {pending ? (
                      <div className="actions">
                        <button
                          type="button"
                          className="btn btn-success btn-sm"
                          disabled={busy}
                          onClick={(event) => onDecide(request, 'approve', event)}
                        >
                          <CheckIcon size={15} />
                          Approve
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          disabled={busy}
                          onClick={(event) => onDecide(request, 'reject', event)}
                        >
                          <XIcon size={15} />
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="muted-cell">-</span>
                    )}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default RequestsTable;
