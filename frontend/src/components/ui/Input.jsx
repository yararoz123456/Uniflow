export default function Input({ label, type = "text", placeholder, id, value, onChange, actionButton }) {
  return (
    <div className="mb-4 w-full">
      <label htmlFor={id} className="block text-sm font-bold text-gray-800 mb-1 text-right">
        {label}
      </label>
      
      <div className="relative flex items-center">
        <input
          id={id}
          dir="ltr"
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full text-right placeholder:text-right bg-blue-50 border border-blue-200 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-600 block p-3 pl-16 pr-12 transition-colors"
        />
        
        {/* زر العين سيظهر هنا */}
        {actionButton && (
          <div className="absolute right-3">
            {actionButton}
          </div>
        )}
      </div>
    </div>
  );
}