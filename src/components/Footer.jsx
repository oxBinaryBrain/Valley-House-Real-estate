import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

import { listing } from "../data/listing";
import Logo from "./Logo";

const socialLinks = [
  { href: "https://instagram.com", icon: <FaInstagram />, label: "Instagram" },
  { href: "https://linkedin.com", icon: <FaLinkedinIn />, label: "LinkedIn" },
  { href: "https://youtube.com", icon: <FaYoutube />, label: "YouTube" },
];

const navMap = [
  { label: "The Residence", href: "#residence" },
  { label: "The Estate", href: "#estate" },
  { label: "The Gallery", href: "#gallery" },
  { label: "The Floorplan", href: "#floorplan" },
  { label: "The Location", href: "#location" },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const roman = (n) =>
    ["M", "MM", "MMM"][Math.floor(n / 1000) - 1] +
    ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"][
      Math.floor((n % 1000) / 100)
    ] +
    ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"][
      Math.floor((n % 100) / 10)
    ] +
    ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"][n % 10];

  return (
    <footer className="relative w-screen overflow-hidden bg-paper-50 text-ink-900">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />

      <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-12 px-8 pt-20 pb-16 sm:px-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo tone="dark" />
          <p className="mt-6 max-w-md font-display text-3xl font-light leading-tight tracking-[-0.015em] text-ink-900">
            A small brokerage on the California coast.
            <br />
            <span className="italic text-teal-500">
              Twelve listings. Twenty-eight years.
            </span>
          </p>
          <div className="mt-8 flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="flex size-10 items-center justify-center rounded-full border border-ink-500/15 text-ink-500/80 transition-colors hover:border-teal-500 hover:text-teal-600"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 md:col-span-5 md:grid-cols-3">
          <div>
            <span className="text-eyebrow text-ink-500/65">Residence</span>
            <ul className="mt-4 space-y-2 text-sm text-ink-700">
              {navMap.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-teal-600">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="text-eyebrow text-ink-500/65">Office</span>
            <ul className="mt-4 space-y-2 text-sm text-ink-700">
              <li>{listing.agent.phone}</li>
              <li>{listing.agent.email}</li>
              <li>{listing.agent.office.line1}</li>
              <li>{listing.agent.office.line2}</li>
            </ul>
          </div>
          <div>
            <span className="text-eyebrow text-ink-500/65">Legal</span>
            <ul className="mt-4 space-y-2 text-sm text-ink-700">
              <li className="text-ink-500/50">Available on request</li>
              <li className="text-ink-500/50">{listing.agent.role}</li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-2">
          <span className="text-eyebrow text-ink-500/65">Quiet list</span>
          <p className="mt-3 text-sm text-ink-700">{listing.brand.quietList}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm text-ink-500/50">
            Coming soon
          </span>
        </div>
      </div>

      <div className="border-t border-ink-500/10">
        <div className="mx-auto flex max-w-[1480px] flex-col items-center justify-between gap-3 px-8 py-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500/65 sm:flex-row sm:px-14">
          <p>
            &copy; {listing.brand.name} {roman(year)}. All rights reserved.
            Listing {listing.ref}.
          </p>
          <p>
            Designed and built by {listing.brand.name}. Crafted on the
            California coast.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
