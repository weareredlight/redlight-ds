import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./Pill-bzTcyHNk.js";import{n as r,t as i}from"./figma-aZnNzCpy.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{t(),r(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Displays/Pill`,component:n,parameters:{design:i(`1840:118658`),docs:{description:{component:`Small, fully rounded rectangle that can be used to visually display and select different options or categories. It is typically used to represent discrete values, such as different statuses or types of content. Each pill is typically labeled with a text label, can be removed by clicking on the cross icon to the right.`}}},args:{children:`Pill Example`},argTypes:{variant:{control:`radio`,options:[`default`,`error`,`success`]}}},s={args:{onClose:void 0},parameters:{docs:{description:{story:`This is the default pill.`}}}},c={args:{variant:`success`,onClose:void 0},parameters:{docs:{description:{story:`This variation can label successful outcomes.`}}}},l={args:{variant:`error`,onClose:void 0},parameters:{docs:{description:{story:`This variation can label errors.`}}}},u={args:{onClose:a()},parameters:{docs:{description:{story:`When you have a group of pills you can delete them by pressing the cross button.`}}}},d={args:{style:{backgroundColor:`yellow`,color:`green`},onClose:void 0},parameters:{docs:{description:{story:"You can pass `style` or `className` to your pill in order to create your own variations."}}}},f=[`Default`,`Success`,`Error`,`Closable`,`CustomCSS`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    onClose: undefined
  },
  parameters: {
    docs: {
      description: {
        story: 'This is the default pill.'
      }
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    onClose: undefined
  },
  parameters: {
    docs: {
      description: {
        story: 'This variation can label successful outcomes.'
      }
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'error',
    onClose: undefined
  },
  parameters: {
    docs: {
      description: {
        story: 'This variation can label errors.'
      }
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    onClose: fn()
  },
  parameters: {
    docs: {
      description: {
        story: 'When you have a group of pills you can delete them by pressing the cross button.'
      }
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    style: {
      backgroundColor: 'yellow',
      color: 'green'
    },
    onClose: undefined
  },
  parameters: {
    docs: {
      description: {
        story: 'You can pass \`style\` or \`className\` to your pill in order to create your own variations.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Closable,d as CustomCSS,s as Default,l as Error,c as Success,f as __namedExportsOrder,o as default};