interface PlaceholderImageProps {
  width: number;
  height: number;
  alt: string;
  className?: string;
  text?: string;
}

export default function PlaceholderImage({
  width,
  height,
  alt,
  className = '',
  text,
}: PlaceholderImageProps) {
  return (
    <div
      className={`bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-500 ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
      role="img"
      aria-label={alt}
    >
      <div className="text-center">
        <div className="text-4xl mb-2">🖼️</div>
        {text && <p className="text-sm font-medium">{text}</p>}
        <p className="text-xs opacity-75">
          {width}x{height}
        </p>
      </div>
    </div>
  );
}
