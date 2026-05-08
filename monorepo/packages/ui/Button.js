export default function Button({ label = 'Click me', onClick, type = 'button', variant = 'primary' }) {
  const base = 'px-4 py-2 rounded-lg text-sm font-medium transition-colors';
  const styles = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  };
  return (
    <button type={type} onClick={onClick} className={`${base} ${styles[variant]}`}>
      {label}
    </button>
  );
}