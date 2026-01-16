export const GlassButton = ({
  href,
  children,
  ariaLabel,
  className = "",
}: { 
  href: string; 
  children: React.ReactNode; 
  ariaLabel?: string; 
  className?: string 
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`
        inline-flex items-center justify-center 
        w-full px-8 py-4 rounded-2xl
        bg-white/10 backdrop-blur-md
        border border-white/20
        text-white font-medium text-lg
        shadow-xl
        transition-all duration-300 ease-in-out
        transform-gpu
        hover:bg-white/20 hover:scale-105 hover:shadow-2xl hover:ring-2 hover:ring-white/40
        active:scale-95
        ${className}
      `.replace(/\s+/g, ' ').trim()}
    >
      {children}
    </a>
  );
};