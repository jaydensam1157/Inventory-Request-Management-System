import { AlertIcon, CheckCircleIcon } from './Icons';

const Notice = ({ type = 'error', children }) => {
  if (!children) return null;
  return (
    <div key={String(children)} className={`notice notice-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {type === 'error' ? <AlertIcon size={18} /> : <CheckCircleIcon size={18} />}
      <span>{children}</span>
    </div>
  );
};

export default Notice;
