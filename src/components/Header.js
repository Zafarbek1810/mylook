export default function Header({ title, leftContent, rightContent, className = "" }) {
  return (
    <header className={`bg-[#479FCD] text-white px-4 py-3 flex items-center justify-center ${className}`}>
      <div className="flex items-center gap-2 ">
        {leftContent || <span className="text-xl font-bold">my look</span>}
      </div>
      {/* {title && (
        <div className="flex-1 text-center">
          <h1 className="text-base font-semibold">{title}</h1>
        </div>
      )} */}
      <div className="flex items-center gap-2">
        {rightContent}
      </div>
    </header>
  );
}

