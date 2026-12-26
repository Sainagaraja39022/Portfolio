import Image from "next/image";

export function SiteLogo({ onHomePage = false }: { onHomePage?: boolean }) {
  return (
    <a
      aria-label="Sai Naga Raja, back to home"
      className="snr-logo"
      href={onHomePage ? "#top" : "/#top"}
    >
      <Image alt="" height={23} src="/images/snr-logo.png" width={55} />
    </a>
  );
}
