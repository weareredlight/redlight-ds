import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./Toggle-c5dJZWNE.js";import{n as a,t as o}from"./figma-aZnNzCpy.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{s=t(),r(),a(),c=n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=e=>{let[t,n]=(0,s.useState)(e.value??!1);return(0,s.useEffect)(()=>n(e.value??!1),[e.value]),(0,c.jsx)(i,{...e,value:t,onChange:t=>{n(!!t.target.value),e.onChange(t)}})},d={title:`Components/Data Input/Toggle`,component:i,render:u,parameters:{design:o(`1840:118240`),docs:{description:{component:`Toggle is a control that is used to quickly switch between two possible states. Toggles are only used for these binary actions that occur immediately after the user “flips the switch”. They are commonly used for “on/off” switches.`}}},args:{id:`toggle-example`,onChange:l()},argTypes:{label:{control:`text`},description:{control:`text`},value:{control:`boolean`},labelPosition:{control:`radio`,options:[`left`,`right`]},state:{control:`radio`,options:[`null`,`error`,`dirty`,`disabled`]}}},f={args:{label:`This is the label`,description:`This is the description`}},p={args:{id:`toggle-left`,label:`This is the label`,labelPosition:`left`},parameters:{docs:{description:{story:`Using the "labelPosition" prop, you can change the position of the label.`}}}},m={args:{id:`toggle-on`,label:`This is the label`,value:!0},parameters:{docs:{description:{story:`Use "value" and "onChange" to control the toggle.`}}}},h={args:{id:`toggle-dirty`,label:`This is the label`,value:!0,state:`dirty`},parameters:{docs:{description:{story:`The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.`}}}},g={args:{id:`toggle-disabled`,label:`This is the label`,value:!0,state:`disabled`},parameters:{docs:{description:{story:'With `state="disabled"` the toggle cannot be switched.'}}}},_={args:{id:`toggle-error-example`,label:`This is the label`,state:`error`,errorMsg:`Don't forget to toggle this option`},parameters:{docs:{description:{story:`If there is an error, it will turn red and may also show a custom error message`}}}},v=[`Default`,`LabelPosition`,`On`,`Dirty`,`Disabled`,`Error`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'This is the label',
    description: 'This is the description'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'toggle-left',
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'toggle-on',
    label: 'This is the label',
    value: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Use "value" and "onChange" to control the toggle.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'toggle-dirty',
    label: 'This is the label',
    value: true,
    state: 'dirty'
  },
  parameters: {
    docs: {
      description: {
        story: 'The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'toggle-disabled',
    label: 'This is the label',
    value: true,
    state: 'disabled'
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`state="disabled"\` the toggle cannot be switched.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'toggle-error-example',
    label: 'This is the label',
    state: 'error',
    errorMsg: "Don't forget to toggle this option"
  },
  parameters: {
    docs: {
      description: {
        story: 'If there is an error, it will turn red and may also show a custom error message'
      }
    }
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{f as Default,h as Dirty,g as Disabled,_ as Error,p as LabelPosition,m as On,v as __namedExportsOrder,d as default};