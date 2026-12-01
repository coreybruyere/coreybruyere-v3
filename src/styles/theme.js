import { rem, lighten, darken, rgba } from 'polished'

export const breakpoints = ['42em', '56em', '68em', '80em', '125em'] // 672, 896, 1088, 1280, 2000

export const sizes = {
  maxWidth: '80rem',
  maxWidthCentered: '56rem',
}

export const responsive = {
  small: '35em',
  medium: '50em',
  large: '70em',
}

export const space = [
  0,
  rem(4),
  rem(8),
  rem(16),
  rem(24),
  rem(32),
  rem(64),
  rem(128),
  rem(256),
]

export const fontSizes = [
  rem(12),
  rem(14),
  rem(16),
  rem(20),
  rem(24),
  rem(32),
  rem(42),
  rem(48),
]

export const lightColors = {
  text: '#515554', // Dark Gray
  textOpposite: '#f9f9f9',
  background: '#f6fffe', // Offwhite
  backgroundOpposite: '#1f1f1f',
  card: '#ffffff', // White
  primary: '#ae6300', // Orange
  secondary: '#006157', // Teal
  tertiary: '#F93140', // Red
  muted: '#bcbcbc', // Light Gray
  shadow: '#fdfdfd', // Dark Gray
}

export const darkColors = {
  text: '#f9f9f9', // Dark Gray
  textOpposite: '#515554',
  background: '#1f1f1f', // Offblack
  backgroundOpposite: '#f6fffe',
  card: '#151515', // Light Black
  primary: lighten('.35', lightColors.primary), // Orange
  secondary: '#00c7b3', // Teal
  tertiary: '#F93140', // Red
  muted: '#bcbcbc', // Light Gray
  shadow: '#515554', // Dark Gray
}

// Colors that components previously derived at runtime with polished.
// They are precomputed per mode so they can live in CSS custom properties.
const withDerived = c => ({
  ...c,
  secondaryLight: lighten(0.2, c.secondary),
  secondaryHover: darken(0.09, c.secondary),
  secondaryLightHover: darken(0.09, lighten(0.2, c.secondary)),
  secondaryTranslucent: rgba(c.secondary, 0.4),
  primaryTranslucent: rgba(c.primary, 0.6),
  shadowDark25: darken(0.25, c.shadow),
  shadowDark30: darken(0.3, c.shadow),
  shadowDark35: darken(0.35, c.shadow),
})

const toVarName = key =>
  `--color-${key.replace(/[A-Z0-9]+/g, m => `-${m.toLowerCase()}`)}`

const light = withDerived(lightColors)
const dark = withDerived(darkColors)

// CSS declarations for each mode, injected by GlobalStyle. The mode class on
// <body> is set by an inline script in html.js before first paint, so the
// correct palette applies immediately and there is no light-mode flash.
export const colorVars = mode =>
  Object.entries(mode === 'dark' ? dark : light)
    .map(([key, value]) => `${toVarName(key)}: ${value};`)
    .join('\n')

// Theme colors resolve to CSS variables, so the theme object never changes
// between light and dark mode.
export const colors = Object.keys(light).reduce(
  (acc, key) => ({ ...acc, [key]: `var(${toVarName(key)})` }),
  {}
)

export const theme = {
  colors,
  breakpoints,
  fontSizes,
  sizes,
  space: {
    ...space,
    nil: space[0],
    xs: space[1],
    base: space[2],
    med: space[3],
    lg: space[4],
    xl: space[5],
  },
  responsive,
}
