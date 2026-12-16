import { useState } from 'react';
import { EyeIcon, EyeOffIcon, LockIcon } from './Icons';

const TextField = ({ id, label, icon, right, ...inputProps }) => (
  <div className="tf">
    {icon && <span className="tf-icon">{icon}</span>}
    <input id={id} placeholder=" " {...inputProps} />
    <label htmlFor={id}>{label}</label>
    {right}
  </div>
);

export const PasswordField = ({ id, label, ...props }) => {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      id={id}
      label={label}
      icon={<LockIcon size={18} />}
      type={visible ? 'text' : 'password'}
      right={
        <button
          type="button"
          className="tf-toggle"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
        </button>
      }
      {...props}
    />
  );
};

export default TextField;
