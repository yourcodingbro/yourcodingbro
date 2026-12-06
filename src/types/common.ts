export type Navigation = {
  [key: string]: NavigationItem;
};

export type NavigationItem = {
  href: string;
  /** Same-page anchor used instead of href on the homepage. */
  homeHref?: string;
  labelKey: string;
  ariaKey?: string;
};

export type CTA = { labelKey: string; ariaKey?: string } & (
  | {
      action: "link";
      href: string;
    }
  | {
      action: "click";
      onClick: () => void;
    }
);

export type SelectOption = {
  value: string;
  label: string;
};
