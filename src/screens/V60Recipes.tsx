import { Link, Navigate, useParams } from 'react-router-dom'
import { BackHeader, Card, Screen, SectionLabel } from '../components/layout'
import { useI18n } from '../i18n/useI18n'
import { useUnitFormat } from '../lib/units'
import { formatClock, formatRatio } from '../lib/brew'
import { stepLabel } from '../lib/stepLabel'
import { V60_RECIPES, getV60Recipe, v60RecipeQuery } from '../data/v60Recipes'

function copy(lang: 'id' | 'en', id: string) {
  const labels = {
    id: { title: 'V60 Recipe Guide', intro: 'Pilih karakter seduhan, ikuti parameter, lalu mulai brewing dengan timer otomatis.', recipes: 'Koleksi resep', dose: 'Kopi', water: 'Air', ratio: 'Rasio', grind: 'Gilingan', temp: 'Suhu air', bloom: 'Bloom', sequence: 'Urutan pouring', technique: 'Teknik brewing', target: 'Target waktu seduh', sensory: 'Ekspektasi rasa', use: 'Pakai di kalkulator', start: 'Mulai brewing', note: 'Target air pada setiap langkah adalah angka kumulatif di timbangan.', back: 'Semua resep', min: 'menit' },
    en: { title: 'V60 Recipe Guide', intro: 'Choose your brew profile, follow the parameters, and start brewing with the guided timer.', recipes: 'Recipe collection', dose: 'Coffee', water: 'Water', ratio: 'Brew ratio', grind: 'Grind size', temp: 'Water temp', bloom: 'Bloom', sequence: 'Pouring sequence', technique: 'Brewing technique', target: 'Target brew time', sensory: 'Sensory expectation', use: 'Use in calculator', start: 'Start brewing', note: 'Each water target is the cumulative scale reading.', back: 'All recipes', min: 'min' },
  }
  return labels[lang][id as keyof typeof labels.id]
}

export function V60RecipeList() {
  const { lang } = useI18n()
  const c = (id: string) => copy(lang, id)
  return (
    <Screen nav>
      <BackHeader to="/seduh/v60" title={c('title')} />
      <div className="flex flex-col gap-4 px-5 pt-2">
        <p className="m-0 text-sm leading-relaxed text-muted">{c('intro')}</p>
        <SectionLabel>{c('recipes')}</SectionLabel>
        <div className="flex flex-col gap-3">
          {V60_RECIPES.map((recipe) => (
            <Link key={recipe.id} to={`/v60-resep/${recipe.id}`} className="overflow-hidden rounded-2xl border border-line bg-surface text-ink no-underline">
              <div className={`relative flex min-h-32 flex-col justify-between bg-gradient-to-br ${recipe.accent} p-4 text-white`}>
                <span className="text-[10px] font-bold tracking-[.22em] text-lime-300">RECIPE {recipe.number}</span>
                <div>
                  <h2 className="m-0 font-display text-2xl font-bold tracking-tight">{recipe.name}</h2>
                  <p className="m-0 mt-1 text-sm italic text-white/80">{recipe.tagline}</p>
                </div>
                <span className="absolute right-4 top-4 rounded-full border border-white/30 px-3 py-1 text-xs">{formatRatio(recipe.water / recipe.coffee)}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 p-3 text-xs">
                <div><span className="block text-muted">{c('dose')}</span><strong>{recipe.coffee} g</strong></div>
                <div><span className="block text-muted">{c('water')}</span><strong>{recipe.water} g</strong></div>
                <div><span className="block text-muted">{c('target')}</span><strong>{formatClock(recipe.timeSeconds)}</strong></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Screen>
  )
}

export function V60RecipeDetail() {
  const { recipeId } = useParams()
  const { lang, t } = useI18n()
  const u = useUnitFormat()
  const recipe = getV60Recipe(recipeId)
  if (!recipe) return <Navigate to="/v60-resep" replace />
  const c = (id: string) => copy(lang, id)
  const query = v60RecipeQuery(recipe)
  return (
    <Screen nav>
      <BackHeader to="/v60-resep" title={recipe.name} />
      <div className="flex flex-col gap-4 px-5 pt-2">
        <div className={`flex min-h-44 flex-col justify-between rounded-2xl bg-gradient-to-br ${recipe.accent} p-5 text-white`}>
          <span className="text-xs font-bold tracking-[.2em] text-lime-300">V60 · RECIPE {recipe.number}</span>
          <div>
            <h1 className="m-0 font-display text-3xl font-bold">{recipe.name}</h1>
            <p className="m-0 mt-1 italic text-white/80">{recipe.tagline}</p>
            <p className="mb-0 mt-3 max-w-sm text-sm text-white/90">{recipe.description}</p>
          </div>
        </div>

        <section className="flex flex-col gap-2">
          <SectionLabel>{c('recipes')} · {c('dose')}</SectionLabel>
          <Card className="grid grid-cols-2 gap-0 p-3">
            {[
              [c('dose'), u.fmtWeight(recipe.coffee)],
              [c('water'), u.fmtWeight(recipe.water)],
              [c('ratio'), formatRatio(recipe.water / recipe.coffee)],
              [c('grind'), t(`grind.${recipe.grind}` as never)],
              [c('temp'), u.fmtTemp(recipe.temperature)],
              [c('bloom'), `${u.fmtWeight(recipe.bloom)} / ${recipe.bloomSeconds}s`],
            ].map(([label, value]) => (
              <div key={label} className="border-b border-line-soft px-2 py-3 last:border-0">
                <span className="block text-xs text-muted">{label}</span>
                <strong className="text-sm">{value}</strong>
              </div>
            ))}
          </Card>
        </section>

        <section className="flex flex-col gap-2">
          <SectionLabel>{c('sequence')}</SectionLabel>
          <Card className="p-3">
            <ol className="m-0 list-none p-0">
              {recipe.steps.map((step, index) => (
                <li key={`${step.type}-${step.atSec}`} className="flex items-center gap-3 border-b border-line-soft py-2.5 last:border-0">
                  <span className="w-12 shrink-0 font-mono text-xs text-muted">{formatClock(step.atSec)}</span>
                  <span className="min-w-0 flex-1 text-sm font-medium">{stepLabel(t, step, 'v60')}</span>
                  {step.targetG !== undefined && <strong className="font-mono text-sm">{u.fmtWeight(step.targetG)}</strong>}
                  {index === 0 && <span className="sr-only">Bloom</span>}
                </li>
              ))}
            </ol>
            <p className="mb-0 mt-2 text-xs leading-relaxed text-muted">{c('note')}</p>
          </Card>
        </section>

        <section className="flex flex-col gap-2">
          <SectionLabel>{c('technique')}</SectionLabel>
          <Card className="p-3.5 text-sm leading-relaxed">{recipe.technique}</Card>
        </section>
        <section className="flex flex-col gap-2">
          <SectionLabel>{c('sensory')}</SectionLabel>
          <Card className="p-3.5 text-sm leading-relaxed">{recipe.sensory}</Card>
        </section>
        <div className="rounded-xl bg-inverse p-4 text-on-inverse">
          <span className="text-xs text-on-inverse-muted">{c('target')}</span>
          <div className="mt-1 font-mono text-2xl font-bold">{formatClock(recipe.timeSeconds)}</div>
        </div>
        <Link to={`/seduh/v60?${query}`} className="flex min-h-12 items-center justify-center rounded-xl border border-accent px-4 text-center text-sm font-semibold text-accent no-underline">{c('use')}</Link>
        <Link to={`/seduh/v60/timer?${query}`} className="flex min-h-14 items-center justify-center rounded-xl bg-accent px-4 text-center font-semibold text-on-accent no-underline">{c('start')}</Link>
      </div>
    </Screen>
  )
}
