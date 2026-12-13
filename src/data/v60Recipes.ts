import type { BrewStep } from '../lib/brew'

export interface V60Recipe {
  id: string
  number: string
  name: string
  tagline: string
  description: string
  coffee: number
  water: number
  temperature: number
  grind: 'mediumFine' | 'medium' | 'mediumCoarse'
  bloom: number
  bloomSeconds: number
  timeSeconds: number
  technique: string
  sensory: string
  steps: BrewStep[]
  accent: string
}

export const V60_RECIPES: V60Recipe[] = [
  {
    id: 'clean-bright', number: '01', name: 'Clean & Bright',
    tagline: 'Crisp. Light. Bright.',
    description: 'Seduhan ringan dengan kejernihan rasa dan acidity yang segar.',
    coffee: 15, water: 255, temperature: 92, grind: 'mediumCoarse',
    bloom: 45, bloomSeconds: 40, timeSeconds: 180,
    technique: 'Three controlled pulse pours · Thin circular pouring · Minimal agitation · No aggressive swirling',
    sensory: 'Light body, crisp acidity, clean finish, bright floral and citrus notes.',
    accent: 'from-emerald-950 to-emerald-800',
    steps: [
      { type: 'bloom', atSec: 0, targetG: 45 },
      { type: 'pour', atSec: 40, targetG: 115, n: 1 },
      { type: 'pour', atSec: 80, targetG: 185, n: 2 },
      { type: 'pour', atSec: 120, targetG: 255, n: 3 },
      { type: 'drawdown', atSec: 180 },
    ],
  },
  {
    id: 'sweet-balanced', number: '02', name: 'Sweet & Balanced',
    tagline: 'Round sweetness. Balanced acidity.',
    description: 'Resep seimbang untuk menonjolkan rasa manis, body bulat, dan acidity yang nyaman.',
    coffee: 15, water: 240, temperature: 94, grind: 'mediumFine',
    bloom: 45, bloomSeconds: 45, timeSeconds: 180,
    technique: 'Three controlled pours · Consistent circular pouring · Gentle swirl after blooming · Maintain a steady water level',
    sensory: 'Pronounced sweetness, rounded body, balanced acidity.',
    accent: 'from-amber-950 to-amber-800',
    steps: [
      { type: 'bloom', atSec: 0, targetG: 45 },
      { type: 'pour', atSec: 45, targetG: 120, n: 1 },
      { type: 'pour', atSec: 90, targetG: 180, n: 2 },
      { type: 'pour', atSec: 135, targetG: 240, n: 3 },
      { type: 'drawdown', atSec: 180 },
    ],
  },
  {
    id: 'fruity-juicy', number: '03', name: 'Fruity & Juicy',
    tagline: 'Vibrant acidity. Juicy sensation.',
    description: 'Pola tuang bertahap untuk karakter buah yang ekspresif dan sensasi juicy.',
    coffee: 15, water: 225, temperature: 93, grind: 'medium',
    bloom: 45, bloomSeconds: 35, timeSeconds: 180,
    technique: 'Three pulse pours after blooming · Start with a small pour, then increase volume · Controlled circular pouring · One gentle swirl after the final pour',
    sensory: 'Expressive fruity notes, lively acidity, juicy mouthfeel.',
    accent: 'from-rose-950 to-orange-900',
    steps: [
      { type: 'bloom', atSec: 0, targetG: 45 },
      { type: 'pour', atSec: 35, targetG: 90, n: 1 },
      { type: 'pour', atSec: 70, targetG: 150, n: 2 },
      { type: 'pour', atSec: 105, targetG: 225, n: 3 },
      { type: 'drawdown', atSec: 180 },
    ],
  },
  {
    id: 'full-body', number: '04', name: 'Full Body',
    tagline: 'Rich. Dense. Bold.',
    description: 'Ekstraksi lebih pekat untuk body tebal, rasa kaya, dan mouthfeel penuh.',
    coffee: 15, water: 210, temperature: 90, grind: 'mediumFine',
    bloom: 45, bloomSeconds: 45, timeSeconds: 195,
    technique: 'Two main pulse pours · Controlled stronger water flow · Circular pouring · One gentle swirl after the final pour',
    sensory: 'Higher perceived concentration, rich flavor, fuller mouthfeel, round finish.',
    accent: 'from-stone-950 to-stone-700',
    steps: [
      { type: 'bloom', atSec: 0, targetG: 45 },
      { type: 'pour', atSec: 45, targetG: 130, n: 1 },
      { type: 'pour', atSec: 90, targetG: 210, n: 2 },
      { type: 'drawdown', atSec: 195 },
    ],
  },
  {
    id: 'high-clarity', number: '05', name: 'High Clarity',
    tagline: 'Clean extraction. Defined flavors.',
    description: 'Lima pulse pour kecil untuk memisahkan karakter rasa dan menghasilkan cup yang jernih.',
    coffee: 15, water: 255, temperature: 94, grind: 'mediumCoarse',
    bloom: 30, bloomSeconds: 40, timeSeconds: 195,
    technique: 'Five small pulse pours · Approximately 20-second intervals · Gentle and controlled water flow · Minimal agitation · Avoid excessive swirling',
    sensory: 'Defined flavor separation, transparent cup character, delicate aroma, clean finish.',
    accent: 'from-emerald-950 to-teal-800',
    steps: [
      { type: 'bloom', atSec: 0, targetG: 30 },
      { type: 'pour', atSec: 40, targetG: 75, n: 1 },
      { type: 'pour', atSec: 60, targetG: 120, n: 2 },
      { type: 'pour', atSec: 80, targetG: 165, n: 3 },
      { type: 'pour', atSec: 100, targetG: 210, n: 4 },
      { type: 'pour', atSec: 120, targetG: 255, n: 5 },
      { type: 'drawdown', atSec: 195 },
    ],
  },
]

export function getV60Recipe(id: string | undefined): V60Recipe | undefined {
  return V60_RECIPES.find((recipe) => recipe.id === id)
}

/** Query understood by the existing V60 calculator and brew timer. */
export function v60RecipeQuery(recipe: V60Recipe): string {
  const query = new URLSearchParams({
    kopi: String(recipe.coffee),
    rasio: String(recipe.water / recipe.coffee),
    suhu: String(recipe.temperature),
    giling: recipe.grind,
    waktu: String(recipe.timeSeconds),
    langkah: recipe.steps.map((step) => {
      const code = step.type === 'bloom' ? 'b' : step.type === 'pour' ? 'p' : 'd'
      return `${code}${step.atSec}${step.targetG !== undefined ? `-${step.targetG}` : ''}`
    }).join('_'),
  })
  return query.toString()
}
