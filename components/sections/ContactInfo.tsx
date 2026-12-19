import { eventTypes, group, isRealUrl, socialLinks } from "@/lib/data";
import { socialIcons } from "@/components/ui/icons";
import SectionLabel from "@/components/ui/SectionLabel";

/** Right column of the contact page: booking email, event scope, and live social links. */
export default function ContactInfo() {
  const activeSocials = [
    { key: "instagram" as const, href: socialLinks.instagram },
    { key: "youtube" as const, href: socialLinks.youtube },
    { key: "facebook" as const, href: socialLinks.facebook },
  ].filter((item) => isRealUrl(item.href));

  return (
    <aside className="cartoon-card overflow-hidden">
      <div className="grid h-2.5 w-full grid-cols-3 border-b-2 border-outline" aria-hidden="true">
        <div className="bg-sapphire" />
        <div className="bg-crimson" />
        <div className="bg-gold" />
      </div>

      <div className="p-7 sm:p-9">
        <SectionLabel accent="sapphire">Direct Contact</SectionLabel>

        <p className="mt-5 font-body text-base leading-relaxed text-ink-muted">
          Whether it&apos;s a church service, concert, conference, or festival, we would
          be honoured to minister alongside you and propel the Gospel through song.
        </p>

        <div className="mt-7 border-t-2 border-line pt-5">
          <p className="label-meta text-ink-subtle">Booking Email</p>
          <a
            href={`mailto:${group.email}`}
            className="mt-2 inline-block font-display text-2xl font-bold text-crimson underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-sapphire dark:text-gold-light"
          >
            {group.email}
          </a>
        </div>

        <div className="mt-6 border-t-2 border-line pt-5">
          <p className="label-meta text-ink-subtle">Gatherings Served</p>
          <p className="mt-2 font-body text-sm font-semibold text-ink">
            {eventTypes.filter((t) => t !== "Other").join(" · ")}
          </p>
        </div>

        <div className="mt-6 border-t-2 border-line pt-5">
          <p className="label-meta text-ink-subtle">Reach</p>
          <p className="mt-2 font-body text-sm font-semibold text-ink">{group.location}</p>
        </div>

        {activeSocials.length > 0 && (
          <div className="mt-6 border-t-2 border-line pt-5">
            <p className="label-meta text-ink-subtle">Follow</p>
            <div className="mt-3 flex items-center gap-3">
              {activeSocials.map(({ key, href }) => {
                const { Icon, label } = socialIcons[key];
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-outline bg-surface text-ink shadow-cartoon-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-cartoon"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
