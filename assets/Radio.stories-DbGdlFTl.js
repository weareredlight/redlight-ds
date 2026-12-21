import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./Flex-E_iIe-3y.js";import{n as a,t as o}from"./Radio-D_bl9C_w.js";import{n as s,t as c}from"./figma-aZnNzCpy.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{l=t(),a(),r(),s(),u=n(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/Data Input/Radio`,component:o,parameters:{design:c(`1840:118175`),docs:{description:{component:`A radio input allows people to select only one option from a number of choices. Radio is generally displayed in a radio group.`}}},args:{id:`radio-default`,onChange:d()},argTypes:{labelPosition:{control:`radio`,options:[`left`,`right`]},disabled:{control:`boolean`},checked:{control:`boolean`}}},p={args:{label:`This is the label`,description:`This is the description`}},m={args:{id:`radio-left`,label:`This is the label`,labelPosition:`left`},parameters:{docs:{description:{story:`Using the "labelPosition" prop, you can change the position of the label.`}}}},h={args:{id:`radio-disabled`,label:`This is the label`,checked:!0,disabled:!0},parameters:{docs:{description:{story:`Disabled radios cannot be selected.`}}}},g=[{value:`free`,label:`Free`,description:`Up to 3 projects`},{value:`pro`,label:`Pro`,description:`Unlimited projects`},{value:`team`,label:`Team`,description:`Unlimited projects and members`}],_=()=>{let[e,t]=(0,l.useState)(`pro`);return(0,u.jsx)(i,{direction:`column`,align:`start`,gap:`sm`,children:g.map(n=>(0,u.jsx)(o,{id:`radio-plan-${n.value}`,name:`plan`,value:n.value,label:n.label,description:n.description,checked:e===n.value,onChange:e=>t(e.target.value)},n.value))})},v={render:_,parameters:{controls:{disable:!0},docs:{description:{story:`Give every radio in a group the same "name", and keep the selected value in state.`},source:{code:`
const [plan, setPlan] = useState('pro')

return (
  <>
    {plans.map(option => (
      <Radio
        key={option.value}
        id={\`radio-plan-\${option.value}\`}
        name='plan'
        value={option.value}
        label={option.label}
        checked={plan === option.value}
        onChange={e => setPlan(e.target.value)}
      />
    ))}
  </>
)
`}}}},y=[`Default`,`LabelPosition`,`Disabled`,`Group`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'This is the label',
    description: 'This is the description'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'radio-left',
    label: 'This is the label',
    labelPosition: 'left'
  },
  parameters: {
    docs: {
      description: {
        story: 'Using the "labelPosition" prop, you can change the position of the label.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'radio-disabled',
    label: 'This is the label',
    checked: true,
    disabled: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled radios cannot be selected.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: GroupTemplate,
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'Give every radio in a group the same "name", and keep the selected value in state.'
      },
      source: {
        code: \`
const [plan, setPlan] = useState('pro')

return (
  <>
    {plans.map(option => (
      <Radio
        key={option.value}
        id={\\\`radio-plan-\\\${option.value}\\\`}
        name='plan'
        value={option.value}
        label={option.label}
        checked={plan === option.value}
        onChange={e => setPlan(e.target.value)}
      />
    ))}
  </>
)
\`
      }
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}b();export{p as Default,h as Disabled,v as Group,m as LabelPosition,y as __namedExportsOrder,f as default};