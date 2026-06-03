interface IconProps {
  name: string;
  size?: number;
  color?: string;
  stroke?: number;
}

export function Icon({ name, size = 18, color = "currentColor", stroke = 1.6 }: IconProps) {
  const paths: Record<string, React.ReactNode> = {
    search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
    pin: <><path d="M12 21s-6.5-6-6.5-11A6.5 6.5 0 0112 3.5 6.5 6.5 0 0118.5 10c0 5-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
    yen: <><path d="M12 4l-4 6h8l-4-6z" /><path d="M12 10v9" /><path d="M8 13h8M8 16h8" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
    heart: <path d="M12 20s-7-4.4-7-9.5A3.8 3.8 0 0112 8a3.8 3.8 0 017 2.5C19 15.6 12 20 12 20z" />,
    chat: <path d="M20 12a7.5 7.5 0 01-10.6 6.8L4 20l1.2-4.2A7.5 7.5 0 1120 12z" />,
    check: <path d="M5 12.5l4.5 4.5L19 7" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5" /></>,
    bell: <><path d="M6 9a6 6 0 0112 0c0 5 1.5 6 1.5 6h-15S6 14 6 9z" /><path d="M10 19a2 2 0 004 0" /></>,
    bookmark: <path d="M7 4h10v16l-5-3.5L7 20z" />,
    filter: <path d="M4 6h16M7 12h10M10 18h4" />,
    sparkle: <path d="M12 4l1.7 4.8L18 10.5l-4.3 1.7L12 17l-1.7-4.8L6 10.5l4.3-1.7z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    cal: <><rect x="4" y="5.5" width="16" height="15" rx="2" /><path d="M4 10h16M8 3v5M16 3v5" /></>,
    doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 13h5M10 16h5" /></>,
    send: <path d="M5 12l15-7-4 15-4-6-7-2z" />,
    star: <path d="M12 4l2.3 5.2 5.7.5-4.3 3.8 1.3 5.6L12 16.8 7 19.4l1.3-5.6L4 10l5.7-.5z" />,
    badge: <><circle cx="12" cy="9" r="5.5" /><path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5" /></>,
  };
  const p = paths[name];
  if (!p) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{p}</svg>
  );
}
