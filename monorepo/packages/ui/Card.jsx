export default function Card({ title, children }) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
        {title && <h3 className="text-base font-medium text-gray-800 mb-3">{title}</h3>}
        {children}
      </div>
    );
  }