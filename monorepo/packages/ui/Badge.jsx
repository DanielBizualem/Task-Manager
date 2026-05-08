export default function Badge({ label, variant = 'default' }) {
    const styles = {
      default: 'bg-gray-100 text-gray-600',
      success: 'bg-green-100 text-green-700',
      warning: 'bg-yellow-100 text-yellow-700',
      danger:  'bg-red-100 text-red-600',
      info:    'bg-blue-100 text-blue-700',
    };
    return (
      <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${styles[variant]}`}>
        {label}
      </span>
    );
  }