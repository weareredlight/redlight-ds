import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./DatePicker-C9bzokDP.js";var a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{a=t(),r(),o=n(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=new Date().toISOString().split(`T`)[0],l=e=>{let[t,n]=(0,a.useState)(e.value);return(0,a.useEffect)(()=>n(e.value),[e.value]),(0,o.jsx)(i,{...e,value:t,onChange:t=>{n(t),e.onChange(t)}})},u={title:`Components/Data Input/Date Picker`,component:i,render:l,decorators:[e=>(0,o.jsx)(`div`,{id:`date-picker-wrapper`,style:{minHeight:`275px`},children:e()})],parameters:{docs:{source:{excludeDecorators:!0},description:{component:`Date Picker is a component that allows users to select a day, a week, a month or a year from a calendar.`}}},args:{name:`date-picker`,label:`Select a date`,value:c,onChange:s()},argTypes:{mode:{control:`inline-radio`,options:[`day`,`week`,`month`,`year`]},disabled:{control:`boolean`},fullWidth:{control:`boolean`}}},d={parameters:{docs:{description:{story:`By default, the Date Picker component displays a text input field with a calendar icon. Clicking on the calendar icon opens a calendar for selecting a date. Its footer clears the date or picks today.`}}}},f={args:{locale:`pt-PT`},parameters:{docs:{description:{story:"The field order and separators and the first day of the week follow the browser's locale. Set the `locale` prop to use another one. The month and weekday names stay in English, and the value is always `YYYY-MM-DD`."}}}},p={args:{locale:`pt-PT`,localizeNames:!0},parameters:{docs:{description:{story:"With `localizeNames`, the month and weekday names are in the locale's language. Weekdays are cut to 3 letters, e.g. `seg`."}}}},m={args:{format:`y-MM-dd`},parameters:{docs:{description:{story:"The `format` prop overrides the locale's field order, with the Unicode tokens `d`, `dd`, `M`, `MM` and `y`."}}}},h={args:{label:`Select a week`,mode:`week`},parameters:{docs:{description:{story:"With `mode='week'`, the calendar picks a whole week: pointing at a day shows its week, and a week can also be picked from its number. The week starts on the locale's first day, the field shows its first and last days, and the value is the first day as `YYYY-MM-DD`. A value on any day of the week selects that week."}}}},g={args:{label:`Select a week`,mode:`week`,formatWeek:({number:e,year:t})=>`Week ${e} - ${t}`},parameters:{docs:{description:{story:"`formatWeek` sets the text the field shows for a week. It gets the week's `number`, as the calendar shows it, the `year` it is counted in, and its `start` and `end` days. The value stays the first day as `YYYY-MM-DD`."},source:{code:`const [week, setWeek] = useState('2026-12-07')

<DatePicker
  name='week'
  label='Select a week'
  mode='week'
  value={week}
  onChange={setWeek}
  formatWeek={({ number, year }) => \`Week \${number} - \${year}\`}
/>`}}}},_={args:{label:`Select a month`,mode:`month`,value:c.slice(0,7)},parameters:{docs:{description:{story:"With `mode='month'`, the field has only the month and the year, the calendar opens on the months, and the value is `YYYY-MM`."}}}},v={args:{label:`Select a year`,mode:`year`,value:c.slice(0,4)},parameters:{docs:{description:{story:"With `mode='year'`, the field has only the year, the calendar opens on the years, and the value is `YYYY`."}}}},y={args:{error:`Invalid date format`},parameters:{docs:{description:{story:"You can display an error message by setting the `error` prop to a string."}}}},b={args:{disabled:!0},parameters:{docs:{description:{story:`A disabled Date Picker cannot be opened or edited.`}}}},x={args:{fullWidth:!0},parameters:{docs:{description:{story:`The Date Picker can occupy the full width of the parent container.`}}}},S=[`Default`,`CustomLocale`,`LocalizedNames`,`CustomFormat`,`WeekSelector`,`CustomWeekFormat`,`MonthSelector`,`YearSelector`,`WithError`,`Disabled`,`FullWidth`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'By default, the Date Picker component displays a text input field with a calendar icon. Clicking on the calendar icon opens a calendar for selecting a date. Its footer clears the date or picks today.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    locale: 'pt-PT'
  },
  parameters: {
    docs: {
      description: {
        story: 'The field order and separators and the first day of the week follow the browser\\'s locale. Set the \`locale\` prop to use another one. The month and weekday names stay in English, and the value is always \`YYYY-MM-DD\`.'
      }
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    locale: 'pt-PT',
    localizeNames: true
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`localizeNames\`, the month and weekday names are in the locale\\'s language. Weekdays are cut to 3 letters, e.g. \`seg\`.'
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{\n  args: {\n    format: 'y-MM-dd'\n  },\n  parameters: {\n    docs: {\n      description: {\n        story: 'The `format` prop overrides the locale\\'s field order, with the Unicode tokens `d`, `dd`, `M`, `MM` and `y`.'\n      }\n    }\n  }\n}",...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Select a week',
    mode: 'week'
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`mode=\\'week\\'\`, the calendar picks a whole week: pointing at a day shows its week, and a week can also be picked from its number. The week starts on the locale\\'s first day, the field shows its first and last days, and the value is the first day as \`YYYY-MM-DD\`. A value on any day of the week selects that week.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Select a week',
    mode: 'week',
    formatWeek: ({
      number,
      year
    }) => \`Week \${number} - \${year}\`
  },
  parameters: {
    docs: {
      description: {
        story: '\`formatWeek\` sets the text the field shows for a week. It gets the week\\'s \`number\`, as the calendar shows it, the \`year\` it is counted in, and its \`start\` and \`end\` days. The value stays the first day as \`YYYY-MM-DD\`.'
      },
      // Storybook shows a function prop as \`() => {}\`, so the example is written out
      source: {
        code: \`const [week, setWeek] = useState('2026-12-07')

<DatePicker
  name='week'
  label='Select a week'
  mode='week'
  value={week}
  onChange={setWeek}
  formatWeek={({ number, year }) => \\\`Week \\\${number} - \\\${year}\\\`}
/>\`
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Select a month',
    mode: 'month',
    value: today.slice(0, 7)
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`mode=\\'month\\'\`, the field has only the month and the year, the calendar opens on the months, and the value is \`YYYY-MM\`.'
      }
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Select a year',
    mode: 'year',
    value: today.slice(0, 4)
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`mode=\\'year\\'\`, the field has only the year, the calendar opens on the years, and the value is \`YYYY\`.'
      }
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Invalid date format'
  },
  parameters: {
    docs: {
      description: {
        story: 'You can display an error message by setting the \`error\` prop to a string.'
      }
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  parameters: {
    docs: {
      description: {
        story: 'A disabled Date Picker cannot be opened or edited.'
      }
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    fullWidth: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The Date Picker can occupy the full width of the parent container.'
      }
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{m as CustomFormat,f as CustomLocale,g as CustomWeekFormat,d as Default,b as Disabled,x as FullWidth,p as LocalizedNames,_ as MonthSelector,h as WeekSelector,y as WithError,v as YearSelector,S as __namedExportsOrder,u as default};