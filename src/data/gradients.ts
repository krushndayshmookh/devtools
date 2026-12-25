export interface Gradient {
  id: number
  slug: string
  name: string
  colors: string[]
  /** Extra words the search box matches, mostly colour families. */
  tags: string
}

const list: [string, string[], string][] = [
  ['Indigo', ['#4e54c8', '#8f94fb'], 'blue purple violet'],
  ['Lime', ['#56ab2f', '#a8e063'], 'green'],
  ['Amber', ['#f2994a', '#f2c94c'], 'orange yellow warm'],
  ['Dusk', ['#614385', '#516395'], 'purple blue muted'],
  ['Red', ['#f85032', '#e73827'], 'orange warm'],
  ['Peach', ['#f6d365', '#fda085'], 'yellow orange warm pastel'],
  ['Sky', ['#a1c4fd', '#c2e9fb'], 'blue light pastel'],
  ['Teal', ['#6dd5ed', '#2193b0'], 'blue cyan'],
  ['Blush', ['#ff9a9e', '#fad0c4'], 'pink light pastel'],
  ['Berry', ['#cc2b5e', '#753a88'], 'pink purple magenta'],
  ['Sunset', ['#ff5f6d', '#ffc371'], 'red orange yellow warm'],
  ['Cream', ['#ffefba', '#ffffff'], 'yellow white light pastel'],
  ['Steel Blue', ['#2c3e50', '#3498db'], 'blue dark'],
  ['Midnight', ['#0f0c29', '#302b63'], 'blue purple dark'],
  ['Hot Pink', ['#f857a6', '#ff5858'], 'pink red'],
  ['Navy', ['#141e30', '#243b55'], 'blue dark'],
  ['Plum Mist', ['#20002c', '#cbb4d4'], 'purple dark lilac'],
  ['Ember', ['#000000', '#e74c3c'], 'black red dark'],
  ['Messenger', ['#00c6ff', '#0072ff'], 'blue cyan facebook'],
  ['Green Beach', ['#02aab0', '#00cdac'], 'teal green cyan'],
  ['Intuitive Purple', ['#da22ff', '#9733ee'], 'purple magenta violet'],
  ['Emerald Water', ['#348f50', '#56b4d3'], 'green blue'],
  ['Lemon Twist', ['#3ca55c', '#b5ac49'], 'green yellow olive'],
  ['Monte Carlo', ['#cc95c0', '#dbd4b4', '#7aa1d2'], 'pink beige blue pastel three'],
  ['Horizon', ['#003973', '#e5e5be'], 'blue cream dark'],
  ['Rose Water', ['#e55d87', '#5fc3e4'], 'pink blue'],
  ['Frozen', ['#403b4a', '#e7e9bb'], 'grey gray cream dark'],
  ['Mango Pulp', ['#f09819', '#edde5d'], 'orange yellow warm'],
  ['Bloody Mary', ['#ff512f', '#dd2476'], 'red pink orange'],
  ['Aubergine', ['#aa076b', '#61045f'], 'purple magenta dark'],
  ['Aqua Marine', ['#1a2980', '#26d0ce'], 'blue teal cyan'],
  ['Sunrise', ['#ff512f', '#f09819'], 'red orange warm'],
  ['Purple Paradise', ['#1d2b64', '#f8cdda'], 'blue pink dark']
]

export const gradients: Gradient[] = list.map(([name, colors, tags], i) => ({
  id: i + 1,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
  name,
  colors,
  tags
}))

export interface Direction {
  slug: string
  label: string
  /** CSS keyword, or 'radial'. */
  value: string
  /** Degrees to turn the up arrow icon. */
  rotate: number
}

/** Laid out as a 3x3 compass: the position of each button is the direction the gradient runs. */
export const directions: Direction[] = [
  { slug: 'to-top-left', label: 'To top left', value: 'to top left', rotate: -45 },
  { slug: 'to-top', label: 'To top', value: 'to top', rotate: 0 },
  { slug: 'to-top-right', label: 'To top right', value: 'to top right', rotate: 45 },
  { slug: 'to-left', label: 'To left', value: 'to left', rotate: -90 },
  { slug: 'radial', label: 'Radial', value: 'radial', rotate: 0 },
  { slug: 'to-right', label: 'To right', value: 'to right', rotate: 90 },
  { slug: 'to-bottom-left', label: 'To bottom left', value: 'to bottom left', rotate: -135 },
  { slug: 'to-bottom', label: 'To bottom', value: 'to bottom', rotate: 180 },
  { slug: 'to-bottom-right', label: 'To bottom right', value: 'to bottom right', rotate: 135 }
]

export function gradientCss(colors: string[], direction: string): string {
  const stops = colors.join(', ')
  return direction === 'radial'
    ? `radial-gradient(circle, ${stops})`
    : `linear-gradient(${direction}, ${stops})`
}
