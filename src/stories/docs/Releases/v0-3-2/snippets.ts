// Code snippets shown on the v0.3.2 release page

export const MonthAndYear = `<DatePicker name='month' label='Month' mode='month' value={month} onChange={setMonth} />
<DatePicker name='year' label='Year' mode='year' value={year} onChange={setYear} />

// month: '2026-12'
// year: '2026'`

export const Week = `<DatePicker
  name='week'
  label='Week'
  mode='week'
  value={week} // the week's first day, e.g. '2026-12-07'. Any day of the week selects it
  onChange={setWeek}
  // Optional: the text the field shows. By default, the first and last days
  formatWeek={({ number, year }) => \`Week \${number} - \${year}\`}
/>`

export const WeekMigration = `// Before
<DatePicker isWeekSelector value={day} onChange={setDay} />

// Now: onChange gets the week's first day, not the day that was clicked
<DatePicker mode='week' value={week} onChange={setWeek} />`
