import { Icon } from './Comparison.jsx'

// What works as in the official server today. Keep in step with docs/guide/what-is-kilocore.md in the kilocore repository.
// [feature, Yes | Partly | No, what works or what is missing]
const groups = [
  ['Playing together', [
    ['Server list, message and icon', 'Yes'],
    ['Accounts, encryption and compression', 'Yes'],
    ['Seeing other players', 'Partly', 'Moving, arm swings and what they hold or wear. No crouching.'],
    ['Player list', 'Yes'],
    ['Chat', 'Partly', 'Works, but messages are not signed.'],
    ['Commands', 'Partly', '/help, /list, /ping and /gamemode, and a server console to op, kick, save and stop.'],
  ]],
  ['World', [
    ['Terrain, biomes and caves', 'Yes', 'A seed gives the same land as in 26.3.'],
    ['Trees, plants and ores', 'Partly', 'The same, except for some where chunks meet. There the official game differs from itself too.'],
    ['Breaking and placing blocks', 'Partly', 'Speed, drops and shapes match. Sand does not fall and crops do not grow.'],
    ['Saving the world', 'Yes', 'In the format of the official game.'],
    ['Flowing water and lava', 'No'],
    ['Day, night and weather', 'No'],
    ['Redstone', 'No'],
    ['Villages and other structures', 'No'],
    ['The Nether and the End', 'No'],
  ]],
  ['Survival', [
    ['Game modes', 'Yes'],
    ['Inventory and items', 'Partly', 'Carry, sort, wear, throw and pick up. Enchantments and names are lost.'],
    ['Health, hunger and damage', 'Partly', 'Falls, drowning, lava and starving. Armor does not protect and nothing burns.'],
    ['Crafting and smelting', 'No'],
    ['Chests and other containers', 'No'],
    ['Enchanting and potions', 'No'],
    ['Animals and monsters', 'No'],
    ['Combat', 'No'],
  ]],
]

/** What Kilocore has, partly has and lacks compared with the official server. */
export function Vanilla() {
  const all = groups.flatMap(([, rows]) => rows)
  const count = (answer) => all.filter(([, a]) => a === answer).length

  return (
    <section aria-labelledby="vanilla" className="mx-auto max-w-7xl py-12">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="vanilla" className="text-2xl font-semibold">What works from vanilla</h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {count('Yes')} done, {count('Partly')} partly, {count('No')} missing
        </p>
      </div>
      <div className="grid items-start gap-x-8 gap-y-10 lg:grid-cols-3">
        {groups.map(([group, rows]) => (
          <table key={group} className="w-full text-left text-sm">
            <caption className="pb-3 text-left font-medium">{group}</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([feature, answer, note]) => (
                <tr key={feature} className="border-t border-neutral-200 align-top dark:border-neutral-800">
                  <th scope="row" className="py-3 pr-4 font-normal">
                    {feature}
                    {note && <span className="mt-1 block text-xs text-neutral-600 dark:text-neutral-400">{note}</span>}
                  </th>
                  <td className="w-20 py-3">
                    <span className="flex items-center gap-1 text-xs">
                      <Icon answer={answer} />
                      {answer}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </section>
  )
}
