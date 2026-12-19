export default function BrandLogo({ inverted = false, compact = false, size = 'md' }) {
  const isLarge = size === 'lg';

  return (
    <span className="inline-flex items-center gap-3 shrink-0 select-none">
      <span
        className={`flex items-center justify-center overflow-hidden rounded-xl bg-[#FCF9F2] ring-1 transition-all shrink-0 ${
          isLarge ? 'h-14 w-14 shadow-md' : 'h-11 w-11 shadow-sm'
        } ${inverted ? 'ring-white/30' : 'ring-black/10'}`}
      >
        <img
          src="/assets/aistudio/image_1eeb825d.png"
          alt="GreatRich Property & Food Ltd logo"
          className="h-full w-full object-contain scale-[1.28]"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-extrabold tracking-[0.07em] whitespace-nowrap ${
            isLarge ? 'text-lg' : 'text-[15px]'
          } ${inverted ? 'text-white' : 'text-[#153D2B]'}`}
        >
          GREATRICH
        </span>
        {!compact && (
          <span
            className={`mt-1 font-medium tracking-[0.13em] whitespace-nowrap ${
              isLarge ? 'text-[10px]' : 'text-[9px]'
            } ${inverted ? 'text-white/80' : 'text-[#24784C]'}`}
          >
            PROPERTY &amp; FOOD LTD
          </span>
        )}
      </span>
    </span>
  );
}
