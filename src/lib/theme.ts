/**
 * The daisyUI themes a reader can pick. They are defined in `src/routes/layout.css`, and
 * `src/app.html` has its own copy of the names and the key below.
 */
export const themes = ['wireframe', 'luxury'] as const;
export type Theme = (typeof themes)[number];

/** The localStorage key. No value means the theme follows the system's light or dark setting. */
export const themeKey = 'theme';
