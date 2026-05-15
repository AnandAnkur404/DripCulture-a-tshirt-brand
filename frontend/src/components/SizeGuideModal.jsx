import { X } from "lucide-react";

const sizeChart = [
  { size: "S", chest: 110, length: 71, shoulder: 56 },
  { size: "M", chest: 116, length: 73, shoulder: 58 },
  { size: "L", chest: 122, length: 75, shoulder: 60 },
  { size: "XL", chest: 128, length: 77, shoulder: 62 },
  { size: "XXL", chest: 134, length: 79, shoulder: 64 },
];

export default function SizeGuideModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/80 grid place-items-center px-4 py-10" onClick={onClose} data-testid="size-guide-modal">
      <div className="bg-[#0A0A0A] border border-white/15 max-w-2xl w-full p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">Reference</p>
            <h3 className="font-display text-3xl">SIZE GUIDE</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10" data-testid="close-size-guide">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-white/70 mb-6">
          All measurements in <span className="font-mono text-white">CM</span>. Oversized fit. We recommend sizing as you would normally — they're already designed roomy.
        </p>

        <table className="w-full font-mono text-sm">
          <thead>
            <tr className="border-b border-white/15 text-left">
              <th className="py-3 text-[10px] uppercase tracking-widest text-white/50 font-normal">Size</th>
              <th className="py-3 text-[10px] uppercase tracking-widest text-white/50 font-normal">Chest</th>
              <th className="py-3 text-[10px] uppercase tracking-widest text-white/50 font-normal">Length</th>
              <th className="py-3 text-[10px] uppercase tracking-widest text-white/50 font-normal">Shoulder</th>
            </tr>
          </thead>
          <tbody>
            {sizeChart.map((row) => (
              <tr key={row.size} className="border-b border-white/5">
                <td className="py-3 text-white">{row.size}</td>
                <td className="py-3 text-white/70">{row.chest}</td>
                <td className="py-3 text-white/70">{row.length}</td>
                <td className="py-3 text-white/70">{row.shoulder}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-6 text-xs text-white/50 leading-relaxed">
          Still unsure? Drop us a DM on Instagram — we'll help you find your fit.
        </p>
      </div>
    </div>
  );
}
