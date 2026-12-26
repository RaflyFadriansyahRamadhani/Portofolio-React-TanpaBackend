import { useEffect, useRef, useState } from "react";

/**
 * Membuat isinya muncul saat masuk layar: fade + naik sedikit + terungkap
 * dari kiri, seperti motif yang sedang digambar.
 *
 * Kelasnya ada di index.css (.batik-rule / .batik-rule.is-in). Kalau browser
 * tidak punya IntersectionObserver, isinya langsung ditampilkan.
 */
export default function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setTampil(true);
      return undefined;
    }

    const pengamat = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTampil(true);
            pengamat.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -2% 0px" }
    );

    pengamat.observe(el);
    return () => pengamat.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`batik-rule ${tampil ? "is-in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
