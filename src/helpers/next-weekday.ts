// Zwraca najbliższą przyszłą datę (lub dziś) dla podanego dnia tygodnia
// dayOfWeek: 0 = niedziela, 1 = poniedziałek, ..., 6 = sobota
export const nextWeekday = (dayOfWeek: number): Date => {
  const today = new Date()
  const todayDay = today.getDay()
  const diff = (dayOfWeek - todayDay + 7) % 7
  const result = new Date(today)
  result.setDate(today.getDate() + diff)

  return result
}

// Indeks = numer dnia tygodnia (0 = niedziela)
export const WEEKLY_LABELS = [
  'każda niedziela',
  'każdy poniedziałek',
  'każdy wtorek',
  'każda środa',
  'każdy czwartek',
  'każdy piątek',
  'każda sobota',
]

export const parseDateOrWeekday = (date: string): Date | null => {
  // Próba parsowania ISO
  const iso = new Date(`${date}T12:00:00`)
  if (!isNaN(iso.getTime())) return iso

  // Próba mapowania polskiego dnia tygodnia
  const dayOfWeek = WEEKLY_LABELS.indexOf(date.toLowerCase())
  if (dayOfWeek !== -1) return nextWeekday(dayOfWeek)

  return null
}
