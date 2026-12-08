// EnBee icon system: one stroke icon (24×24 grid, 1.75 stroke, round caps) inside the logo's hexagon.
// The hexagon is filled hive-raised with a honey outline; the icon is drawn in wax.

const HEX = 'M24 2 45 14V38L24 50 3 38V14Z';

const ICONS = {
  // From the brand spec
  phone: 'M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2',
  pin: 'M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11ZM12 7.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z',
  search: 'M10.5 4.5a6 6 0 1 1 0 12 6 6 0 0 1 0-12ZM15 15l5 5',
  star: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8Z',
  chat: 'M4 19V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7ZM8 9h8M8 12.5h5',
  report: 'M4 20h16M7 16v-4M12 16V7M17 16v-6',
  edit: 'M4 20h4L19 9l-4-4L4 16ZM13 7l4 4',
  tag: 'M3 12V4h8l10 10-7 7ZM7.5 7.1a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z',
  // Drawn in the same style for sections the spec doesn't cover
  sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9ZM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z',
  grid: 'M4 4h6.5v8H4ZM13.5 4H20v4.5h-6.5ZM13.5 11.5H20V20h-6.5ZM4 15h6.5v5H4Z',
} as const;

export type HexIconName = keyof typeof ICONS;

interface Props {
  name: HexIconName;
  /** Rendered width in px; the height follows the hexagon's 48:52 shape */
  size?: number;
  className?: string;
}

export default function HexIcon({ name, size = 56, className = '' }: Props) {
  return (
    <svg
      width={size}
      height={Math.round((size * 52) / 48)}
      viewBox="0 0 48 52"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={HEX} fill="var(--color-hive-raised)" stroke="var(--color-honey)" strokeWidth="1.75" />
      <g transform="translate(12 14)" stroke="var(--color-wax)" strokeWidth="1.75">
        <path d={ICONS[name]} />
      </g>
    </svg>
  );
}
