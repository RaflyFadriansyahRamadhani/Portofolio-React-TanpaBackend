import fotodiri from "../assets/fotodiri.jpg";

// The hero portrait, set the way an ID card sets a photo: the picture sits in
// its own frame, the issuer and the holder's details are printed underneath,
// and a plain machine-readable strip closes the card the way a barcode does on
// the real thing. On small screens the same card lies on its side.
const BARS = [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2, 1, 2, 1, 1];

export default function IdCard({ card }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-2.5">
      <div className="grid grid-cols-[92px_1fr] items-start gap-3 sm:grid-cols-[108px_1fr] md:block">
        <div className="overflow-hidden rounded-lg border border-line">
          <img
            src={fotodiri}
            alt="Rafly Fadriansyah Ramadhani"
            className="aspect-[4/5] w-full object-cover object-[center_18%]"
          />
        </div>

        <div className="min-w-0 md:mt-3">
          <p className="text-[9px] uppercase leading-tight tracking-[0.2em] text-faint">
            {card.issuer}
          </p>
          <p className="mt-1.5 font-display text-[15px] font-medium leading-[1.15] tracking-tight text-ink md:text-[17px]">
            {card.holder}
          </p>

          <dl className="mt-3 space-y-1.5 md:mt-3.5 md:space-y-2">
            {card.fields.map((field) => (
              <div
                key={field.label}
                className="border-t border-line pt-1.5 md:pt-2"
              >
                <dt className="text-[8px] uppercase tracking-[0.18em] text-faint">
                  {field.label}
                </dt>
                <dd className="text-[11px] leading-snug text-ink">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-2.5">
        <div className="flex h-4 shrink-0 items-stretch gap-[2px]" aria-hidden="true">
          {BARS.map((width, index) => (
            <span
              key={index}
              className="bg-ink"
              style={{ width: `${width}px`, opacity: index % 3 === 0 ? 0.75 : 0.45 }}
            />
          ))}
        </div>
        <span className="whitespace-nowrap text-[8px] uppercase tracking-[0.16em] text-faint">
          {card.issued}
        </span>
      </div>
    </div>
  );
}
