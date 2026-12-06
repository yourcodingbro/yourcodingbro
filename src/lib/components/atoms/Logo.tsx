import Image from "next/image";
import { Link } from "@/i18n/navigation";

const altText = "YourCodingBro";
const fullWidth = 200;
const iconSize = 40;

export type LogoProps = {
  full?: boolean;
  onClick?: () => void;
  /** Always show the white logo: for a brand ground that stays dark in both themes. */
  onDark?: boolean;
};

/*
 * Renders both logo variants simultaneously.
 * CSS in globals.css uses [data-theme] on <html> to show/hide the correct one —
 * set by an inline script before React hydrates, so no flicker occurs.
 *
 * Dark mode  → logo-white.png / logo-icon-white.png
 * Light mode → logo.png       / logo-icon.png
 */
export default function Logo({ full, onClick, onDark }: LogoProps) {
  if (full) {
    return (
      <Link href="/" onClick={onClick} className="flex items-center">
        <FullLogo onDark={onDark} />
      </Link>
    );
  }

  return (
    <Link href="/" onClick={onClick} className="flex items-center">
      {/* ── Mobile: icon only ── */}
      <span className="md:hidden">
        <IconLogo onDark={onDark} />
      </span>

      {/* ── Desktop: full horizontal logo ── */}
      <span className="hidden md:flex">
        <FullLogo onDark={onDark} />
      </span>
    </Link>
  );
}

function FullLogo({ onDark }: { onDark?: boolean }) {
  return (
    <>
      <Image
        src="/logo-white.png"
        alt={altText}
        width={fullWidth}
        height={iconSize}
        className={onDark ? "logo" : "logo logo-dark"}
        priority
      />
      {!onDark && (
        <Image
          src="/logo.png"
          alt={altText}
          width={fullWidth}
          height={iconSize}
          className="logo logo-light"
          priority
        />
      )}
    </>
  );
}

function IconLogo({ onDark }: { onDark?: boolean }) {
  return (
    <>
      <Image
        src="/logo-icon-white.png"
        alt={altText}
        width={iconSize}
        height={iconSize}
        className={onDark ? "logo" : "logo logo-dark"}
        priority
      />
      {!onDark && (
        <Image
          src="/logo-icon.png"
          alt={altText}
          width={iconSize}
          height={iconSize}
          className="logo logo-light"
          priority
        />
      )}
    </>
  );
}
