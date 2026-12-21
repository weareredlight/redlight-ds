import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./MultiSelect-BDw2jduN.js";import{n as a,t as o}from"./figma-aZnNzCpy.js";var s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{s=t(),r(),a(),c=n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=[{value:`option1`,label:`Option 1`},{value:`option2`,label:`Option 2`},{value:`option3`,label:`Option 3`},{value:`option4`,label:`Option 4`},{value:`option5`,label:`Option 5`}],d=e=>{let[t,n]=(0,s.useState)(e.value);return(0,s.useEffect)(()=>n(e.value),[e.value]),(0,c.jsx)(i,{...e,value:t,onChange:t=>{n(t),e.onChange(t)}})},f={title:`Components/Data Input/Multi Select (Deprecated)`,id:`components-data-input-multi-select`,component:i,render:d,decorators:[e=>(0,c.jsx)(`div`,{style:{minHeight:`200px`},children:e()})],parameters:{design:o(`2981:1574`),layout:`centered`,docs:{source:{excludeDecorators:!0},description:{component:"**Deprecated:** use [SearchableSelect](?path=/docs/components-data-input-searchable-select--how-to-use) with `isMulti`, which takes the same props. MultiSelect will be removed in 0.4.0."}}},args:{name:`multi-select`,label:`Select multiple options`,options:u,value:[`option2`],getLabel:e=>u.find(t=>t.value===e)?.label||``,onChange:l(),hasPills:!1,state:`null`},argTypes:{state:{control:`radio`,options:[`null`,`error`,`dirty`,`disabled`]},hasPills:{control:`boolean`},fullWidth:{control:`boolean`}}},p={parameters:{docs:{description:{story:`This is the default MultiSelect that has an indicator on the right side of the input field to indicate the number of selected options.`},source:{code:`
const myOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  ...
]

const [selectedOptions, setSelectedOptions] = useState<string[]>(['option2'])

return (
  <MultiSelect
    name='multi-select'
    options={myOptions}
    label='Select multiple options'
    value={selectedOptions}
    onChange={options => setSelectedOptions(options)}
    getLabel={value => myOptions.find(option => option.value === value)?.label || ''}
  />
)
`}}}},m={args:{hasPills:!0,value:[`option2`,`option4`]},parameters:{docs:{description:{story:"It can also be displayed with pills to show the selected options by using the `hasPills` prop."},source:{code:`
<MultiSelect
  hasPills
  name='multi-select'
  options={myOptions}
  label='Select multiple options'
  value={selectedOptions}
  onChange={options => setSelectedOptions(options)}
  getLabel={value => myOptions.find(option => option.value === value)?.label || ''}
/>
`}}}},h={args:{value:[],placeholder:`Pick some options...`},parameters:{docs:{description:{story:`The placeholder shows while nothing is selected.`}}}},g={args:{state:`error`,errorMsg:`Select at least two options`},parameters:{docs:{description:{story:'With `state="error"` the field turns red and shows the `errorMsg` below it.'}}}},_={args:{state:`dirty`},parameters:{docs:{description:{story:`The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.`}}}},v={args:{state:`disabled`},parameters:{docs:{description:{story:'With `state="disabled"` the options cannot be changed.'}}}},y=[`Default`,`WithPills`,`Placeholder`,`Error`,`Dirty`,`Disabled`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'This is the default MultiSelect that has an indicator on the right side of the input field to indicate the number of selected options.'
      },
      source: {
        code: \`
const myOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  ...
]

const [selectedOptions, setSelectedOptions] = useState<string[]>(['option2'])

return (
  <MultiSelect
    name='multi-select'
    options={myOptions}
    label='Select multiple options'
    value={selectedOptions}
    onChange={options => setSelectedOptions(options)}
    getLabel={value => myOptions.find(option => option.value === value)?.label || ''}
  />
)
\`
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    hasPills: true,
    value: ['option2', 'option4']
  },
  parameters: {
    docs: {
      description: {
        story: 'It can also be displayed with pills to show the selected options by using the \`hasPills\` prop.'
      },
      source: {
        code: \`
<MultiSelect
  hasPills
  name='multi-select'
  options={myOptions}
  label='Select multiple options'
  value={selectedOptions}
  onChange={options => setSelectedOptions(options)}
  getLabel={value => myOptions.find(option => option.value === value)?.label || ''}
/>
\`
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    value: [],
    placeholder: 'Pick some options...'
  },
  parameters: {
    docs: {
      description: {
        story: 'The placeholder shows while nothing is selected.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'error',
    errorMsg: 'Select at least two options'
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`state="error"\` the field turns red and shows the \`errorMsg\` below it.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'dirty'
  },
  parameters: {
    docs: {
      description: {
        story: 'The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.'
      }
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'disabled'
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`state="disabled"\` the options cannot be changed.'
      }
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}b();export{p as Default,_ as Dirty,v as Disabled,g as Error,h as Placeholder,m as WithPills,y as __namedExportsOrder,f as default};