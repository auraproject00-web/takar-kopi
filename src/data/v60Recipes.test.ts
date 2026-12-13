import { describe, expect, it } from 'vitest'
import { V60_RECIPES, getV60Recipe, v60RecipeQuery } from './v60Recipes'
import { readCustom } from '../lib/custom'
import { readBrewParams } from '../lib/brewParams'
import { METHODS } from './methods'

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
      expect(targets.every((target, index) => index === 0 || target > (targets[index - 1] ?? Number.NEGATIVE_INFINITY))).toBe(true)
    }
  })

  it('round-trips recipe parameters and custom pouring steps through the existing brew URL readers', () => {
    const recipe = getV60Recipe('high-clarity')!
    const search = new URLSearchParams(v60RecipeQuery(recipe))
    const method = METHODS.find((item) => item.id === 'v60')!

    expect(readBrewParams(method, search)).toEqual({
      coffee: recipe.coffee,
      ratio: recipe.water / recipe.coffee,
      style: 'standard',
    })
    expect(readCustom(search)).toEqual({
      tempC: recipe.temperature,
      grind: recipe.grind,
      time: recipe.timeSeconds,
      steps: recipe.steps,
    })
  })

  it('uses valid V60 recipe ratios and cumulative targets for all five presets', () => {
    const method = METHODS.find((item) => item.id === 'v60')!
    for (const recipe of V60_RECIPES) {
      const ratio = recipe.water / recipe.coffee
      expect(ratio).toBeGreaterThanOrEqual(method.ratio.min)
      expect(ratio).toBeLessThanOrEqual(method.ratio.max)
      expect(recipe.steps.filter((step) => step.type === 'pour')).toHaveLength(
        recipe.steps.length - 2,
      )
    }
  })
})
