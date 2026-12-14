export type View = "home" | "menu" | "about" | "order";

/** Navigate between views. `hash` scrolls to a homepage section; `item` prefills the order form. */
export type Navigate = (view: View, hash?: string | null, item?: string | null) => void;
