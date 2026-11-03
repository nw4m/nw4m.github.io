export type IconName =
  | "typescript"
  | "javascript"
  | "python"
  | "node"
  | "cplusplus"
  | "discord"
  | "systems"
  | "bot"
  | "code"
  | "server"
  | "jira"
  | "postman"
  | "docker"
  | "arch"
  | "search"
  | "menu"
  | "close"
  | "spark";

export type SocialName = "Discord" | "Github";

export interface NavLink {
  label: string;
  href: string;
  showOnMobile: boolean;
}

export interface Social {
  name: SocialName;
  href: string;
  handle: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Card {
  title: string;
  body: string;
  icon: IconName;
}

export interface Tech {
  name: string;
  icon: IconName;
}
