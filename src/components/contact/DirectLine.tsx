import { Mail, Phone } from "lucide-react";

import Subtitle from "@/components/ui/Subtitle";
import { founder, teamHeading } from "@/data/contact";
import { team } from "@/data/home";
import { toTelLink } from "@/lib/utils";

const labelClass = "font-mono text-[10px] tracking-[1.5px] uppercase";
const linkClass = "flex items-center gap-2 transition-colors hover:text-brand";

function DetailRow({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line py-3.5">
      <dt className={`${labelClass} ${hint ? "text-brand" : "text-body"}`}>
        {label} {hint && <span>({hint})</span>}
      </dt>
      <dd className="text-[15px] text-ink/90">{children}</dd>
    </div>
  );
}

export default function DirectLine() {
  const otherMembers = team.filter((member) => member.email !== founder.email);

  return (
    <div>
      <Subtitle withLine>{founder.subtitle}</Subtitle>
      <h2 className="mt-4 text-[28px] leading-tight font-bold sm:text-[32px]">
        {founder.title}
      </h2>

      <p className={`${labelClass} mt-8 text-body`}>{founder.roleLabel}</p>
      <p className="mt-2 font-display text-lg font-semibold">{founder.name}</p>

      <dl className="mt-4 border-b border-line">
        {founder.phones.map((phone) => (
          <DetailRow key={phone.number} label={phone.label} hint="Available on WhatsApp">
            <a href={toTelLink(phone.number)} className={linkClass}>
              <Phone className="size-4 shrink-0 fill-brand text-brand" aria-hidden />
              {phone.number}
            </a>
          </DetailRow>
        ))}
        <DetailRow label="Email">
          <a href={`mailto:${founder.email}`} className={`${linkClass} break-all`}>
            <Mail className="size-4 shrink-0 text-brand" aria-hidden />
            {founder.email}
          </a>
        </DetailRow>
      </dl>

      <h3 className={`${labelClass} mt-10 text-body`}>{teamHeading}</h3>

      <ul className="mt-4 divide-y divide-line border-y border-line">
        {otherMembers.map((member) => (
          <li key={member.email} className="py-4">
            <p className="font-display font-semibold">{member.name}</p>

            <ul className="mt-2 space-y-1.5 text-sm text-body">
              {member.phones.map((phone) => (
                <li key={phone}>
                  <a href={toTelLink(phone)} className={linkClass}>
                    <Phone
                      className="size-3.5 shrink-0 fill-brand text-brand"
                      aria-hidden
                    />
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${member.email}`} className={`${linkClass} break-all`}>
                  <Mail className="size-3.5 shrink-0 text-brand" aria-hidden />
                  {member.email}
                </a>
              </li>
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
