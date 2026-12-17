type PathValue<T, Path extends string> = string extends Path
  ? object
  : Path extends `${infer Key}.${infer Rest}`
    ? Key extends keyof T
      ? PathValue<T[Key], Rest>
      : undefined
    : Path extends keyof T
      ? T[Path]
      : undefined

export function getEntry<T, Path extends string>(path: Path, dictionary: T): PathValue<T, Path> {
  const value = path.split('.').reduce<unknown>((entry, key) => {
    if (entry === null || typeof entry !== 'object') return undefined
    return (entry as Record<string, unknown>)[key]
  }, dictionary)

  return value as PathValue<T, Path>
}

export type Params = Record<string, string | number>

export function format(entry: unknown, locale: string, params: Params = {}): string | undefined {
  // Plural object: choose a form based on params.count
  if (entry !== null && typeof entry === 'object') {
    const forms = entry as Partial<Record<Intl.LDMLPluralRule, string>>
    const count = Number(params.count)
    const rule = new Intl.PluralRules(locale).select(count)
    entry = (count === 0 ? forms.zero : undefined) ?? forms[rule] ?? forms.other
  }

  if (typeof entry !== 'string') return undefined

  // Replace {name}, {count}, etc.
  return entry.replace(/\{(\w+)\}/g, (match, key) => {
    if (!Object.hasOwn(params, key)) return match
    const value = params[key]
    return typeof value === 'number' ? value.toLocaleString(locale) : value
  })
}