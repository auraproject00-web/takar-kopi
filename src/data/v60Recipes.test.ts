import { describe, expect, it } from 'vitest'
import { V60_RECIPES, getV60Recipe, v60RecipeQuery } from './v60Recipes'

describe('V60 recipe guide', () => {
  it('contains the five reference brew profiles', () => {
    expect(V60_RECIPES.map((recipe) => recipe.name)).toEqual([
      'Clean & Bright', 'Sweet & Balanced', 'Fruity & Juicy', 'Full Body', 'High Clarity',
    ])
  })

  it('keeps every recipe water target cumulative and ends at its total water', () => {
    for (const recipe of V60_RECIPES) {
      const targets = recipe.steps.filter((step) => step.targetG !== undefined).map((step) => step.targetG!)
      expect(targets.at(-1)).toBe(recipe.water)
      expect(targets.every((target, index) => index === 0 || target > targets[index - 1])).toBe(true)
    }
  })

  it('creates calculator and timer query parameters understood by the existing brew flow', () => {
    const recipe = getV60Recipe('high-clarity')!
    const query = new URLSearchParams(v60RecipeQuery(recipe))
    expect(query.get('kopi')).toBe('15')
    expect(query.get('rasio')).toBe('17')
    expect(query.get('suhu')).toBe('94')
    expect(query.get('giling')).toBe('mediumCoarse')
    expect(query.get('waktu')).toBe('195')
    expect(query.get('langkah')).toContain('b0-30')
    expect(query.get('langkah')).toContain('p120-255')
  })
})
