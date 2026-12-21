import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./Avatar-CKW5wYwP.js";import{n as r,t as i}from"./figma-aZnNzCpy.js";var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),r(),a={title:`Components/General/Avatar`,component:n,parameters:{design:i(`1840:118345`),docs:{description:{component:`An avatar is a visual representation of a user or entity.`}}},args:{name:`Diogo Ribeiro`},argTypes:{size:{control:`radio`,options:[`normal`,`small`]},displayLabel:{control:`boolean`},online:{control:`boolean`},width:{control:`text`}}},o={args:{url:`https://picsum.photos/300/300`,displayLabel:!0,description:`Designer`,online:!0}},s={args:{size:`small`,url:`https://picsum.photos/300/300`,displayLabel:!1,online:!1},parameters:{docs:{description:{story:`Represents the user/organization in a smaller scale.`}}}},c={args:{url:`https://picsum.photos/300/300`,width:`96px`},parameters:{docs:{description:{story:`Use the "width" property for any other size. The height always matches it.`}}}},l={args:{size:`normal`,displayLabel:!1,online:!1},parameters:{docs:{description:{story:`If you don't specify any image url it will display name initials.`}}}},u={args:{size:`normal`,url:`https://picsum.photos/300/300`,displayLabel:!0,online:!1},parameters:{docs:{description:{story:`The name can be displayed if "displayLabel" is set to true.`}}}},d={args:{size:`normal`,url:`https://picsum.photos/300/300`,description:`Designer`,displayLabel:!0,online:!1},parameters:{docs:{description:{story:`You can also add a description to it.`}}}},f={args:{size:`normal`,url:`https://picsum.photos/300/300`,online:!0},parameters:{docs:{description:{story:`The user status can be online, with or without an image.`}}}},p=[`Default`,`Small`,`CustomWidth`,`Initials`,`Label`,`Description`,`Status`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    url: 'https://picsum.photos/300/300',
    displayLabel: true,
    description: 'Designer',
    online: true
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small',
    url: 'https://picsum.photos/300/300',
    displayLabel: false,
    online: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Represents the user/organization in a smaller scale.'
      }
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    url: 'https://picsum.photos/300/300',
    width: '96px'
  },
  parameters: {
    docs: {
      description: {
        story: 'Use the "width" property for any other size. The height always matches it.'
      }
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'normal',
    displayLabel: false,
    online: false
  },
  parameters: {
    docs: {
      description: {
        story: "If you don't specify any image url it will display name initials."
      }
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'normal',
    url: 'https://picsum.photos/300/300',
    displayLabel: true,
    online: false
  },
  parameters: {
    docs: {
      description: {
        story: 'The name can be displayed if "displayLabel" is set to true.'
      }
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'normal',
    url: 'https://picsum.photos/300/300',
    description: 'Designer',
    displayLabel: true,
    online: false
  },
  parameters: {
    docs: {
      description: {
        story: 'You can also add a description to it.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'normal',
    url: 'https://picsum.photos/300/300',
    online: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The user status can be online, with or without an image.'
      }
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}m();export{c as CustomWidth,o as Default,d as Description,l as Initials,u as Label,s as Small,f as Status,p as __namedExportsOrder,a as default};