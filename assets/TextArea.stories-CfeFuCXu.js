import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./TextArea-CRzcb8Zp.js";import{n as a,t as o}from"./figma-aZnNzCpy.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{s=t(),r(),a(),c=n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=e=>{let[t,n]=(0,s.useState)(e.value??``);return(0,s.useEffect)(()=>n(e.value??``),[e.value]),(0,c.jsx)(i,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}})},d={title:`Components/Data Input/Text Area`,component:i,render:u,parameters:{design:o(`1840:119548`),docs:{description:{component:`The textarea element represents a multi-line plain-text editing control, useful when you want to allow users to enter a sizeable amount of free-form text, for example a comment on a review or feedback form.`}}},args:{id:`textarea-example`,placeholder:`Write something...`,label:`This is the label`,description:`This is the description`,onChange:l()},argTypes:{state:{control:`radio`,options:[`null`,`error`,`dirty`,`disabled`]},rows:{control:`number`},maxLength:{control:`number`},required:{control:`boolean`},fullWidth:{control:`boolean`}}},f={},p={args:{id:`textarea-error-example`,value:`Whispering winds caress gentle souls, awakening dreams.`,maxLength:20,state:`error`,errorMsg:`You have reached the character limit.`},parameters:{docs:{description:{story:`You can set a character limit using the "maxLength" property. In this case, or any other case you choose, the textarea will display its error status which can contain a custom message.`}}}},m={args:{id:`textarea-dirty-example`,value:`An edited comment.`,state:`dirty`},parameters:{docs:{description:{story:`The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.`}}}},h={args:{id:`textarea-disabled-example`,value:`You cannot edit this.`,state:`disabled`},parameters:{docs:{description:{story:'With `state="disabled"` the textarea cannot be edited.'}}}},g={args:{id:`textarea-full-width-example`,fullWidth:!0},parameters:{docs:{description:{story:`The textarea can occupy the full width of the parent container.`}}}},_=[`Default`,`Error`,`Dirty`,`Disabled`,`FullWidth`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'textarea-error-example',
    value: 'Whispering winds caress gentle souls, awakening dreams.',
    maxLength: 20,
    state: 'error',
    errorMsg: 'You have reached the character limit.'
  },
  parameters: {
    docs: {
      description: {
        story: 'You can set a character limit using the "maxLength" property. In this case, or any other case you choose, the textarea will display its error status which can contain a custom message.'
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'textarea-dirty-example',
    value: 'An edited comment.',
    state: 'dirty'
  },
  parameters: {
    docs: {
      description: {
        story: 'The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'textarea-disabled-example',
    value: 'You cannot edit this.',
    state: 'disabled'
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`state="disabled"\` the textarea cannot be edited.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'textarea-full-width-example',
    fullWidth: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The textarea can occupy the full width of the parent container.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{f as Default,m as Dirty,h as Disabled,p as Error,g as FullWidth,_ as __namedExportsOrder,d as default};