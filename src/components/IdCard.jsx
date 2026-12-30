import fotodiri from "../assets/fotodiri.jpg";
import qrPddikti from "../assets/qr-pddikti.svg";

// The hero portrait, set the way an ID card sets a photo: the picture sits in
// its own frame, the issuer and the holder's details are printed underneath,
// and a machine-readable corner closes the card. The QR is real: it opens his
// PDDIKTI record, so the card can be checked instead of just looking official.
// On small screens the same card lies on its side.
const PDDIKTI_URL =
  "https://pddikti.kemdiktisaintek.go.id/detail-mahasiswa/tfvBvh_y85wrSb8-xAHKFcjGIb-6eYxgz-VfT2yXITwQftm67tdwDvuQWdSOGpyOXFhmBA==";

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

      <div className="mt-3 flex items-end justify-between gap-3 border-t border-line pt-2.5">
        <a
          href={PDDIKTI_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={card.qrLabel}
          className="u-focus flex items-center gap-2 rounded-[3px]"
        >
          <img
            src={qrPddikti}
            alt=""
            className="h-12 w-12 shrink-0 rounded-[2px] sm:h-[52px] sm:w-[52px]"
          />
          <span className="text-[8px] uppercase leading-tight tracking-[0.16em] text-faint">
            {card.qrCaption}
          </span>
        </a>
        <span className="whitespace-nowrap pb-0.5 text-[8px] uppercase tracking-[0.16em] text-faint">
          {card.issued}
        </span>
      </div>
    </div>
  );
}
