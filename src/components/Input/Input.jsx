import './Input.css';
import { classNames } from '../../utils';

export default function Input({
  label, error, hint, icon: Icon, type = 'text',
  fullWidth = true, className, id, required, ...props
}) {
  const inputId = id || label?.toLowerCase().replace(/\s/g, '-');
  return (
    <div className={classNames('input-group', fullWidth && 'input-full', error && 'input-error', className)}>
      {label && <label htmlFor={inputId} className="input-label">{label}{required && <span className="input-required">*</span>}</label>}
      <div className="input-wrapper">
        {Icon && <Icon size={18} className="input-icon" />}
        {type === 'textarea' ? (
          <textarea id={inputId} className={classNames('input-field', 'input-textarea', Icon && 'input-with-icon')} {...props} />
        ) : (
          <input id={inputId} type={type} className={classNames('input-field', Icon && 'input-with-icon')} {...props} />
        )}
      </div>
      {error && <span className="input-error-msg">{error}</span>}
      {hint && !error && <span className="input-hint">{hint}</span>}
    </div>
  );
}
