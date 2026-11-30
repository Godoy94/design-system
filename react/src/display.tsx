import {
  avatarClasses,
  badgeClasses,
  card,
  initialsFrom,
  skeletonClasses,
  spinner,
  type AvatarSize,
  type BadgeVariant,
  type SkeletonVariant,
} from "@orbe/tokens";
import { useState, type CSSProperties, type ReactNode } from "react";

export function Badge({ label, variant = "neutral" }: { label: string; variant?: BadgeVariant }) {
  return <span className={badgeClasses(variant)}>{label}</span>;
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={className ? `${card.root} ${className}` : card.root}>{children}</section>;
}

export function CardHeader({ children }: { children: ReactNode }) {
  return <div className={card.header}>{children}</div>;
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className={card.title}>{children}</h3>;
}

export function CardDescription({ children }: { children: ReactNode }) {
  return <p className={card.description}>{children}</p>;
}

export function CardContent({ children }: { children: ReactNode }) {
  return <div className={card.body}>{children}</div>;
}

export function CardFooter({ children }: { children: ReactNode }) {
  return <div className={card.footer}>{children}</div>;
}

export function Avatar({ src, alt, initials, size = "md" }: { src?: string; alt: string; initials?: string; size?: AvatarSize }) {
  const [failed, setFailed] = useState(false);
  const letters = initials || initialsFrom(alt);
  const showImage = Boolean(src) && !failed;

  return (
    <span className={avatarClasses(size)} role="img" aria-label={alt}>
      {showImage ? <img src={src} alt="" className="h-full w-full object-cover" onError={() => setFailed(true)} /> : letters}
    </span>
  );
}

export function Spinner({ size = "md", label = "Carregando" }: { size?: "sm" | "md" | "lg"; label?: string }) {
  return (
    <span role="status" className={spinner.wrap}>
      <svg viewBox="0 0 24 24" className={`animate-spin ${spinner.size[size]}`} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
        <path d="M12 4a8 8 0 0 1 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}

export function Skeleton({
  variant = "text",
  width,
  height,
  className,
}: {
  variant?: SkeletonVariant;
  width?: number | string;
  height?: number | string;
  className?: string;
}) {
  const style: CSSProperties = { width, height };
  return <span aria-hidden="true" className={skeletonClasses(variant, className)} style={style} />;
}
