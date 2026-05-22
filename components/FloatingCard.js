export default function FloatingCard({
  color,
  rotation,
  icon: Icon,
  label,
}) {
  return (
    <div
      className={`${color} ${rotation} text-white px-8 py-5 rounded-full flex items-center gap-3 shadow-xl`}
    >
      <Icon size={22} />
      <span className="text-lg font-medium">{label}</span>
    </div>
  );
}