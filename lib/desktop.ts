// Registry of desktop windows: icons on the desktop, taskbar buttons, and routes.
export interface DesktopWindow {
  id: string;
  route: string;
  /** Title shown in the window title bar and taskbar button */
  title: string;
  /** Emoji shown in the title bar / taskbar */
  emoji: string;
  /** Desktop icon image (public path) */
  icon: string;
  /** Label rendered under the icon — omit when the label is baked into the art */
  iconLabel?: string;
  /** Max width of the window frame */
  width: number;
  /** Hide the floating decorations while this window is open (for wide windows) */
  hideDecos?: boolean;
}

export const WINDOWS: DesktopWindow[] = [
  {
    id: "profile",
    route: "/profile",
    title: "My Profile",
    emoji: "💻",
    icon: "/y2k/My_profile.png",
    width: 720,
  },
  {
    id: "work",
    route: "/work",
    title: "My Work",
    emoji: "💿",
    icon: "/y2k/1-4.png",
    iconLabel: "My Work",
    width: 860,
    hideDecos: true,
  },
  {
    id: "stuff",
    route: "/stuff",
    title: "My Stuff",
    emoji: "📁",
    icon: "/y2k/my_stuff.png",
    width: 720,
  },
  {
    id: "guestbook",
    route: "/guestbook",
    title: "Guestbook",
    emoji: "📟",
    icon: "/y2k/phone-1.png",
    iconLabel: "Guestbook",
    width: 960,
    hideDecos: true,
  },
  {
    id: "internet",
    route: "/internet",
    title: "Internet",
    emoji: "🌐",
    icon: "/y2k/Internet.png",
    width: 640,
  },
  {
    id: "bin",
    route: "/bin",
    title: "Recycle Bin",
    emoji: "🗑️",
    icon: "/y2k/Bin.png",
    width: 680,
  },
];

export function windowForPath(pathname: string): DesktopWindow | undefined {
  return WINDOWS.find(
    (w) => pathname === w.route || pathname.startsWith(w.route + "/")
  );
}
