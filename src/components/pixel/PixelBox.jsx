export default function PixelBox({ children, className = '', style }) {
  return (
    <div className={`pixel-box p-4 ${className}`} style={style}>
      {children}
    </div>
  );
}
