import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./Tag-DTIYrDh7.js";import{n as r,t as i}from"./figma-aZnNzCpy.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{t(),r(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Displays/Tag`,component:n,parameters:{design:i(`1840:118633`),docs:{description:{component:`Tags are similar to the pills, but they are typically used to represent more complex, multi-word labels or categories. Each tag is typically displayed as a small, rectangular element with a text label. Like the pills, tags can be removed.`}}},args:{children:`Tag Example`},argTypes:{variant:{control:`radio`,options:[`default`,`error`]},disabled:{control:`boolean`}}},s={args:{onClose:void 0},parameters:{docs:{description:{story:`This is the default tag.`}}}},c={args:{onClose:a()},parameters:{docs:{description:{story:`When you have a group of tags you can delete them by pressing the cross button.`}}}},l={args:{variant:`error`,onClose:a()},parameters:{docs:{description:{story:"Tags can also be used to indicate potential errors or dangerous actions. Error tags never show the close button, even when `onClose` is set."}}}},u={args:{disabled:!0,onClose:a()},parameters:{docs:{description:{story:`Disabled tags keep the close button but it cannot be clicked, so the user cannot delete them.`}}}},d=[`Default`,`Closable`,`Error`,`Disabled`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    onClose: undefined
  },
  parameters: {
    docs: {
      description: {
        story: 'This is the default tag.'
      }
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    onClose: fn()
  },
  parameters: {
    docs: {
      description: {
        story: 'When you have a group of tags you can delete them by pressing the cross button.'
      }
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'error',
    onClose: fn()
  },
  parameters: {
    docs: {
      description: {
        story: 'Tags can also be used to indicate potential errors or dangerous actions. Error tags never show the close button, even when \`onClose\` is set.'
      }
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    onClose: fn()
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled tags keep the close button but it cannot be clicked, so the user cannot delete them.'
      }
    }
  }
}`,...u.parameters?.docs?.source}}}})))()}f();export{c as Closable,s as Default,u as Disabled,l as Error,d as __namedExportsOrder,o as default};