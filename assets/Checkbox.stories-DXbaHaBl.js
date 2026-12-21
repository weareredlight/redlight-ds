import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./Checkbox-7M2gTA9W.js";import{n as a,t as o}from"./figma-aZnNzCpy.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{s=t(),r(),a(),c=n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=e=>{let[t,n]=(0,s.useState)(e.checked??!1);return(0,s.useEffect)(()=>n(e.checked??!1),[e.checked]),(0,c.jsx)(i,{...e,checked:t,onChange:t=>{n(t.target.checked),e.onChange?.(t)}})},d={title:`Components/Data Input/Checkbox`,component:i,render:u,parameters:{design:o(`1840:118110`),docs:{description:{component:`A checkbox is a type of button that lets the user choose between two opposite states, actions, or values. A selected checkbox is considered on when it contains a checkmark and off when it is empty. A checkbox is almost always followed by a title unless it appears in a checklist.`}}},args:{id:`checkbox-default`,onChange:l()},argTypes:{labelPosition:{control:`radio`,options:[`left`,`right`]},state:{control:`radio`,options:[`null`,`error`,`dirty`]},disabled:{control:`boolean`},checked:{control:`boolean`}}},f={args:{label:`This is the label`,description:`This is the description`}},p={args:{id:`checkbox-left`,label:`This is the label`,labelPosition:`left`},parameters:{docs:{description:{story:`Using the "labelPosition" prop, you can change the position of the label.`}}}},m={args:{id:`checkbox-checked`,label:`This is the label`,checked:!0},parameters:{docs:{description:{story:`Use "checked" and "onChange" to control the checkbox.`}}}},h={args:{id:`checkbox-disabled`,label:`This is the label`,checked:!0,disabled:!0},parameters:{docs:{description:{story:`Disabled checkboxes cannot be changed.`}}}},g={args:{id:`checkbox-dirty`,label:`This is the label`,checked:!0,state:`dirty`},parameters:{docs:{description:{story:`The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.`}}}},_={args:{id:`checkbox-error-example`,label:`This is the label`,state:`error`,errorMsg:`Don't forget to check this option`},parameters:{docs:{description:{story:`If there is an error, it will turn red and may also show a custom error message`}}}},v=[`Default`,`LabelPosition`,`Checked`,`Disabled`,`Dirty`,`Error`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'This is the label',
    description: 'This is the description'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'checkbox-left',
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
    id: 'checkbox-checked',
    label: 'This is the label',
    checked: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Use "checked" and "onChange" to control the checkbox.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'checkbox-disabled',
    label: 'This is the label',
    checked: true,
    disabled: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled checkboxes cannot be changed.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'checkbox-dirty',
    label: 'This is the label',
    checked: true,
    state: 'dirty'
  },
  parameters: {
    docs: {
      description: {
        story: 'The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'checkbox-error-example',
    label: 'This is the label',
    state: 'error',
    errorMsg: "Don't forget to check this option"
  },
  parameters: {
    docs: {
      description: {
        story: 'If there is an error, it will turn red and may also show a custom error message'
      }
    }
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{m as Checked,f as Default,g as Dirty,h as Disabled,_ as Error,p as LabelPosition,v as __namedExportsOrder,d as default};