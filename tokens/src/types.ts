export const buttonVariants = ["primary", "secondary", "outline", "ghost", "danger"] as const;
export type ButtonVariant = (typeof buttonVariants)[number];

export const buttonSizes = ["sm", "md", "lg"] as const;
export type ButtonSize = (typeof buttonSizes)[number];

export const iconNames = [
  "plus",
  "arrow-right",
  "search",
  "check",
  "close",
  "chevron-down",
  "chevron-left",
  "chevron-right",
  "info",
  "alert",
  "trash",
  "success",
  "user",
] as const;
export type IconName = (typeof iconNames)[number];

export const badgeVariants = ["neutral", "primary", "success", "warning", "danger"] as const;
export type BadgeVariant = (typeof badgeVariants)[number];

export const feedbackVariants = ["info", "success", "warning", "danger"] as const;
export type FeedbackVariant = (typeof feedbackVariants)[number];

export const placements = ["top", "bottom", "left", "right"] as const;
export type Placement = (typeof placements)[number];

export const avatarSizes = ["sm", "md", "lg"] as const;
export type AvatarSize = (typeof avatarSizes)[number];

export const skeletonVariants = ["text", "circular", "rectangular"] as const;
export type SkeletonVariant = (typeof skeletonVariants)[number];

export interface Choice {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface MenuItem {
  id: string;
  label: string;
  disabled?: boolean;
  danger?: boolean;
  icon?: IconName;
}

export interface TabItem {
  id: string;
  label: string;
  content: string;
  disabled?: boolean;
}

export interface DataColumn {
  key: string;
  header: string;
  sortable?: boolean;
  align?: "left" | "right";
}

export interface SortState {
  key: string;
  direction: "asc" | "desc";
}

export interface ProjectRow {
  name: string;
  area: string;
  status: string;
  progress: number;
}
