import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./GroupButtons-Cn_tfoLG.js";import{n as a,t as o}from"./figma-aZnNzCpy.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{s=t(),r(),a(),c=n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=e=>{let[t,n]=(0,s.useState)(e.selectedButton);return(0,s.useEffect)(()=>n(e.selectedButton),[e.selectedButton]),(0,c.jsx)(i,{...e,selectedButton:t,onButtonSelect:t=>{n(t),e.onButtonSelect(t)}})},d={title:`Components/General/Group Buttons`,component:i,render:u,parameters:{design:o(`3189:5820`),docs:{description:{component:`GroupButtons are a set of buttons that are grouped together. They are typically used to represent a set of actions that are related to each other.`}}},args:{buttons:[{label:`Option 1`,value:`option1`},{label:`Option 2`,value:`option2`}],selectedButton:`option1`,onButtonSelect:l()},argTypes:{selectedButton:{control:`text`}}},f={parameters:{docs:{description:{story:"The selected button uses the primary variant. Keep `selectedButton` in state and update it in `onButtonSelect`."},source:{code:`
const [selected, setSelected] = useState('option1')

return (
  <GroupButtons
    buttons={[
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
    ]}
    selectedButton={selected}
    onButtonSelect={setSelected}
  />
)
`}}}},p={args:{buttons:[{label:`Day`,value:`day`},{label:`Week`,value:`week`},{label:`Month`,value:`month`},{label:`Year`,value:`year`}],selectedButton:`week`},parameters:{docs:{description:{story:`A group can hold any number of options, for example to switch between views.`}}}},m=[`Default`,`ManyOptions`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'The selected button uses the primary variant. Keep \`selectedButton\` in state and update it in \`onButtonSelect\`.'
      },
      source: {
        code: \`
const [selected, setSelected] = useState('option1')

return (
  <GroupButtons
    buttons={[
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
    ]}
    selectedButton={selected}
    onButtonSelect={setSelected}
  />
)
\`
      }
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    buttons: [{
      label: 'Day',
      value: 'day'
    }, {
      label: 'Week',
      value: 'week'
    }, {
      label: 'Month',
      value: 'month'
    }, {
      label: 'Year',
      value: 'year'
    }],
    selectedButton: 'week'
  },
  parameters: {
    docs: {
      description: {
        story: 'A group can hold any number of options, for example to switch between views.'
      }
    }
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Default,p as ManyOptions,m as __namedExportsOrder,d as default};