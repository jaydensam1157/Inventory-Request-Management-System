import { formatDate } from '../utils/format';
import StatusBadge from './StatusBadge';

const RequestsTable = ({ requests, admin = false, remarks = {}, onRemarksChange, onDecide, busyId }) => {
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
              <td colSpan={columns} className="empty">
                No requests found
              </td>
            </tr>
          )}
          {requests.map((request) => {
            const pending = request.status === 'PENDING';
            const busy = busyId === request._id;
            return (
              <tr key={request._id}>
                {admin && (
                  <td>
                    {request.requester ? (
                      <>
                        <div>{request.requester.username}</div>
                        <div className="muted">{request.requester.email}</div>
                      </>
                    ) : (
                      '-'
                    )}
                  </td>
                )}
                <td>{request.item ? request.item.name : 'Deleted item'}</td>
                <td>{request.quantity}</td>
                <td>
                  <StatusBadge status={request.status} />
                </td>
                <td>{formatDate(request.createdAt)}</td>
                <td>
                  {admin && pending ? (
                    <input
                      type="text"
                      aria-label="Remarks"
                      placeholder="Optional remarks"
                      value={remarks[request._id] || ''}
                      onChange={(event) => onRemarksChange(request._id, event.target.value)}
                    />
                  ) : (
                    request.remarks || '-'
                  )}
                </td>
                {admin && (
                  <td>
                    {pending ? (
                      <div className="actions">
                        <button
                          type="button"
                          className="btn btn-success"
                          disabled={busy}
                          onClick={() => onDecide(request, 'approve')}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger"
                          disabled={busy}
                          onClick={() => onDecide(request, 'reject')}
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      '-'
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
