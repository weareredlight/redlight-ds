import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,r as i,t as a}from"./TimePicker-D88gwDgG.js";import{n as o,t as s}from"./figma-aZnNzCpy.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{c=t(),i(),o(),l=n(),{fn:u}=__STORYBOOK_MODULE_TEST__,d=new Date().toTimeString().slice(0,5),f=e=>{let[t,n]=(0,c.useState)(e.value);return(0,c.useEffect)(()=>n(e.value),[e.value]),(0,l.jsx)(r,{...e,value:t,onChange:t=>{n(String(t)),e.onChange(t)}})},p={title:`Components/Data Input/Time Picker`,component:r,render:f,parameters:{design:[s(`7316:416`,`Time`),s(`7316:467`,`Duration`)],docs:{source:{excludeDecorators:!0},description:{component:`Time Picker is a component that allows users to select time or duration.`}}},args:{name:`time-picker`,label:`Select a time`,value:d,onChange:u()},argTypes:{type:{control:`radio`,options:Object.values(a)},fullWidth:{control:`boolean`},disabled:{control:`boolean`}}},m={parameters:{docs:{description:{story:`By default, the Time Picker component displays a text input field with a clock icon. Clicking on the clock icon opens a list of hours and minutes for selecting a time. Its footer clears the time or picks the current one.`}}}},h={name:`12 Hours`,args:{locale:`en-US`},parameters:{docs:{description:{story:"The field and the list show 12 hours (4:00 PM) or 24 hours (16:00) as the browser's locale does. Set the `locale` prop to use another one. AM and PM stay in English unless `localizeNames` is set, and the value is always `HH:mm:ss` in 24 hours."}}}},g={args:{locale:`en-US`,format:`HH:mm`},parameters:{docs:{description:{story:"The `format` prop overrides the locale. Here `HH:mm` shows 24 hours in an `en-US` locale. Use `h` for 12 hours, with `a` for AM/PM."}}}},_={args:{label:`Select a duration`,type:a.DURATION,value:`01:00`},parameters:{docs:{description:{story:`The Time Picker component can be set to display a duration picker instead of a time picker.`}}}},v={args:{description:`Opening time of the store`},parameters:{docs:{description:{story:`A description can be shown under the label.`}}}},y={args:{error:`This field is required`},parameters:{docs:{description:{story:`The Time Picker component can display an error message below the input field.`}}}},b={args:{disabled:!0},parameters:{docs:{description:{story:`A disabled Time Picker cannot be edited.`}}}},x={args:{fullWidth:!0},parameters:{docs:{description:{story:`The Time Picker can occupy the full width of the parent container.`}}}},S=[`Default`,`TwelveHours`,`CustomFormat`,`Duration`,`WithDescription`,`WithError`,`Disabled`,`FullWidth`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'By default, the Time Picker component displays a text input field with a clock icon. Clicking on the clock icon opens a list of hours and minutes for selecting a time. Its footer clears the time or picks the current one.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '12 Hours',
  args: {
    locale: 'en-US'
  },
  parameters: {
    docs: {
      description: {
        story: 'The field and the list show 12 hours (4:00 PM) or 24 hours (16:00) as the browser\\'s locale does. Set the \`locale\` prop to use another one. AM and PM stay in English unless \`localizeNames\` is set, and the value is always \`HH:mm:ss\` in 24 hours.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    locale: 'en-US',
    format: 'HH:mm'
  },
  parameters: {
    docs: {
      description: {
        story: 'The \`format\` prop overrides the locale. Here \`HH:mm\` shows 24 hours in an \`en-US\` locale. Use \`h\` for 12 hours, with \`a\` for AM/PM.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Select a duration',
    type: PickerTypes.DURATION,
    value: '01:00'
  },
  parameters: {
    docs: {
      description: {
        story: 'The Time Picker component can be set to display a duration picker instead of a time picker.'
      }
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    description: 'Opening time of the store'
  },
  parameters: {
    docs: {
      description: {
        story: 'A description can be shown under the label.'
      }
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'This field is required'
  },
  parameters: {
    docs: {
      description: {
        story: 'The Time Picker component can display an error message below the input field.'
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
        story: 'A disabled Time Picker cannot be edited.'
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
        story: 'The Time Picker can occupy the full width of the parent container.'
      }
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{g as CustomFormat,m as Default,b as Disabled,_ as Duration,x as FullWidth,h as TwelveHours,v as WithDescription,y as WithError,S as __namedExportsOrder,p as default};