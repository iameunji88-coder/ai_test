// Material Symbols 아이콘 래퍼
export default function Icon({ name, fill = false, className = '', style, ...rest }) {
  return (
    <span
      className={`material-symbols-outlined${fill ? ' fill' : ''} ${className}`}
      style={style}
      {...rest}
    >
      {name}
    </span>
  );
}
