import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./DatePicker-DHACWRrz.js";import{n as a,t as o}from"./figma-aZnNzCpy.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{s=t(),r(),a(),c=n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=new Date().toISOString().split(`T`)[0],d=e=>{let[t,n]=(0,s.useState)(e.value);return(0,s.useEffect)(()=>n(e.value),[e.value]),(0,c.jsx)(i,{...e,value:t,onChange:t=>{n(t),e.onChange(t)}})},f={title:`Components/Data Input/Date Picker`,component:i,render:d,decorators:[e=>(0,c.jsx)(`div`,{id:`date-picker-wrapper`,style:{minHeight:`275px`},children:e()})],parameters:{design:o(`7307:1038`),docs:{source:{excludeDecorators:!0},description:{component:`Date Picker is a component that allows users to select a day, a week, a month or a year from a calendar.`}}},args:{name:`date-picker`,label:`Select a date`,value:u,onChange:l()},argTypes:{mode:{control:`inline-radio`,options:[`day`,`week`,`month`,`year`]},disabled:{control:`boolean`},fullWidth:{control:`boolean`}}},p={parameters:{docs:{description:{story:`By default, the Date Picker component displays a text input field with a calendar icon. Clicking on the calendar icon opens a calendar for selecting a date. Its footer clears the date or picks today.`}}}},m={args:{locale:`pt-PT`},parameters:{docs:{description:{story:"The field order and separators and the first day of the week follow the browser's locale. Set the `locale` prop to use another one. The month and weekday names stay in English, and the value is always `YYYY-MM-DD`."}}}},h={args:{locale:`pt-PT`,localizeNames:!0},parameters:{docs:{description:{story:"With `localizeNames`, the month and weekday names are in the locale's language. Weekdays are cut to 3 letters, e.g. `seg`."}}}},g={args:{format:`y-MM-dd`},parameters:{docs:{description:{story:"The `format` prop overrides the locale's field order, with the Unicode tokens `d`, `dd`, `M`, `MM` and `y`."}}}},_={args:{label:`Select a week`,mode:`week`},parameters:{docs:{description:{story:"With `mode='week'`, the calendar picks a whole week: pointing at a day shows its week, and a week can also be picked from its number. The week starts on the locale's first day, the field shows its first and last days, and the value is the first day as `YYYY-MM-DD`. A value on any day of the week selects that week."}}}},v={args:{label:`Select a week`,mode:`week`,formatWeek:({number:e,year:t})=>`Week ${e} - ${t}`},parameters:{docs:{description:{story:"`formatWeek` sets the text the field shows for a week. It gets the week's `number`, as the calendar shows it, the `year` it is counted in, and its `start` and `end` days. The value stays the first day as `YYYY-MM-DD`."},source:{code:`const [week, setWeek] = useState('2026-12-07')

<DatePicker
  name='week'
  label='Select a week'
  mode='week'
  value={week}
  onChange={setWeek}
  formatWeek={({ number, year }) => \`Week \${number} - \${year}\`}
/>`}}}},y={args:{label:`Select a month`,mode:`month`,value:u.slice(0,7)},parameters:{docs:{description:{story:"With `mode='month'`, the field has only the month and the year, the calendar opens on the months, and the value is `YYYY-MM`."}}}},b={args:{label:`Select a year`,mode:`year`,value:u.slice(0,4)},parameters:{docs:{description:{story:"With `mode='year'`, the field has only the year, the calendar opens on the years, and the value is `YYYY`."}}}},x={args:{error:`Invalid date format`},parameters:{docs:{description:{story:"You can display an error message by setting the `error` prop to a string."}}}},S={args:{disabled:!0},parameters:{docs:{description:{story:`A disabled Date Picker cannot be opened or edited.`}}}},C={args:{fullWidth:!0},parameters:{docs:{description:{story:`The Date Picker can occupy the full width of the parent container.`}}}},w=[`Default`,`CustomLocale`,`LocalizedNames`,`CustomFormat`,`WeekSelector`,`CustomWeekFormat`,`MonthSelector`,`YearSelector`,`WithError`,`Disabled`,`FullWidth`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'By default, the Date Picker component displays a text input field with a calendar icon. Clicking on the calendar icon opens a calendar for selecting a date. Its footer clears the date or picks today.'
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{\n  args: {\n    format: 'y-MM-dd'\n  },\n  parameters: {\n    docs: {\n      description: {\n        story: 'The `format` prop overrides the locale\\'s field order, with the Unicode tokens `d`, `dd`, `M`, `MM` and `y`.'\n      }\n    }\n  }\n}",...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}}})))()}T();export{g as CustomFormat,m as CustomLocale,v as CustomWeekFormat,p as Default,S as Disabled,C as FullWidth,h as LocalizedNames,y as MonthSelector,_ as WeekSelector,x as WithError,b as YearSelector,w as __namedExportsOrder,f as default};