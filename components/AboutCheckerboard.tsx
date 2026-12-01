const brandColors = ["bg-[#f6da4b]", "bg-[#ff55b6]", "bg-[#8b1ac8]"];
const prideColors = [
  "bg-[#e7475e]/45",
  "bg-[#f49142]/45",
  "bg-[#f6da4b]/55",
  "bg-[#50b585]/45",
  "bg-[#548de2]/45",
  "bg-[#8b1ac8]/35",
];

// Use palette="pride" for special occasions; brand is the everyday design.
export default function AboutCheckerboard({ palette = "brand" }: { palette?: "brand" | "pride" }) {
  const colors = palette === "pride" ? prideColors : brandColors;

  return (
    <div aria-hidden="true" className="absolute inset-x-[5%] inset-y-[7%] grid rotate-3 grid-cols-6 grid-rows-6 overflow-hidden rounded-[40px] border-[6px] border-white/70 bg-[#fff4dc] shadow-xl">
      {Array.from({ length: 36 }, (_, index) => {
        const row = Math.floor(index / 6);
        const isWhite = (row + index % 6) % 2 === 0;
        const color = palette === "pride" ? colors[row % colors.length] : colors[(row + Math.floor(index % 6 / 2)) % colors.length];

        return <span key={index} className={isWhite ? "bg-white" : color} />;
      })}
    </div>
  );
}
