/** Shared by the header, rows and column lines so everything lines up. */
export const COLUMNS =
  "grid w-full grid-cols-[4rem_minmax(0,1fr)] sm:grid-cols-[4rem_minmax(0,1fr)_6rem_10rem] short:grid-cols-[4rem_minmax(0,1fr)_6rem_10rem]";

/** Cell spacing; the transparent border matches the width of the column lines. */
export const CELL = "border-l border-transparent px-4";

/** Columns that phones drop. */
export const WIDE_ONLY = "hidden sm:block short:block";

/** Row height. Rows and the scroll area both read it, so scrolling lands on whole rows. */
export const ROW_HEIGHT = "[--row:3rem] sm:[--row:2.25rem] short:[--row:2rem]";
