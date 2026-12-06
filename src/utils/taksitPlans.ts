import { settings } from '../data/settings'
import type { TaksitPlani } from '../types'
import { getValidTaksitPlanlari } from './loan'

/** Ayarlardan geçerli taksit planlarını döner. */
export function getTaksitPlans(): TaksitPlani[] {
  return getValidTaksitPlanlari(settings.taksitPlanlari)
}
