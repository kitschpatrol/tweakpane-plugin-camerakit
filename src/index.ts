import { RingInputPlugin } from './plugin-ring'
import { WheelInputPlugin } from './plugin-wheel'
import pluginCss from './styles/plugin.scss?inline'

export const id = 'camerakit'
// A direct re-export of the ?inline module makes the bundled declarations import a missing chunk.
// eslint-disable-next-line unicorn/prefer-export-from
export const css = pluginCss
export const plugins = [RingInputPlugin, WheelInputPlugin]

export type { RingInputParams, RingSeries, WheelInputParams } from './util'
export type { RingUnit } from './view/ring'
