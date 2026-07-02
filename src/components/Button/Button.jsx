import './Button.css';
import { classNames } from '../../utils';

export default function Button({
  children, variant = 'primary', size = 'md', fullWidth = false,
  disabled = false, loading = false, icon: Icon, iconRight: IconRight,
  className, type = 'button', ...props
}) {
  return (
    <button
      type={type}
      className={classNames('btn', `btn-${variant}`, `btn-${size}`, fullWidth && 'btn-full', className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <span className="btn-spinner" /> : Icon && <Icon size={size === 'sm' ? 14 : 16} />}
      {children && <span>{children}</span>}
      {IconRight && <IconRight size={size === 'sm' ? 14 : 16} />}
    </button>
  );
}
