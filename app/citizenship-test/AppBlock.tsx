import { capture } from "@/components/Analytics";
import { APP_STORE_URL } from "@/lib/config";
import type { Offer } from "@/lib/offers";
import { STRINGS } from "./strings";

const t = STRINGS.en;

const CTA =
  "mt-4 block w-full rounded-2xl bg-action px-8 py-4 text-center text-lg font-bold text-ink-dark shadow-[0_5px_0_0_var(--color-action-edge)] transition duration-75 hover:brightness-105 active:translate-y-[4px] active:brightness-90 active:shadow-[0_1px_0_0_var(--color-action-edge)]";

/** Closing pitch. Without a configured offer it is a plain store link. */
export default function AppBlock({
  src,
  offer,
}: {
  src: string | undefined;
  offer: Offer | null;
}) {
  const storeClick = () =>
    capture("appstore_click", { src, location: "quiz_appstore", kind: "store" });

  return (
    <section className="rounded-3xl border border-glow/40 bg-glow/10 p-6">
      <h2 className="font-display text-2xl font-bold">{t.app.title}</h2>
      <p className="mt-2 leading-relaxed text-muted">{t.app.pitch}</p>
      {offer ? (
        <>
          <p className="mt-4 font-semibold text-ink">{t.app.offer}</p>
          <a
            href={offer.url}
            onClick={() =>
              capture("appstore_click", {
                src,
                location: "quiz_redeem",
                kind: "redeem",
              })
            }
            className={CTA}
          >
            {t.app.redeem}
          </a>
          <p className="mt-3 text-center text-sm text-muted">
            {t.app.codeLabel}:{" "}
            <code className="rounded bg-base/60 px-1.5 py-0.5 font-mono text-ink">
              {offer.code}
            </code>
          </p>
          <p className="mt-4 text-center text-sm">
            <a
              href={APP_STORE_URL}
              onClick={storeClick}
              className="underline text-muted hover:text-glow"
            >
              {t.app.appStore}
            </a>
          </p>
          <p className="mt-3 text-center text-xs text-muted">
            {t.app.emailNote}
          </p>
        </>
      ) : (
        <a href={APP_STORE_URL} onClick={storeClick} className={CTA}>
          {t.app.download}
        </a>
      )}
    </section>
  );
}
