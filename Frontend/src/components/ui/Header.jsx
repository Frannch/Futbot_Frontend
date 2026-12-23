function Header({ brand, navigation, actions, className = '' }) {
  return (
    <header className={`grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-gray-800 px-4 py-4 md:px-8 ${className}`}>
      <div className="flex items-center gap-2">
        {brand}
      </div>
      {navigation ? (
        <div className="flex min-w-0 justify-center">
          {navigation}
        </div>
      ) : <span />}
      <div className="flex justify-end gap-3">
        {actions}
      </div>
    </header>
  );
}

export default Header;