import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./Link-BsSTSNrt.js";import{n as r,t as i}from"./figma-aZnNzCpy.js";import{n as a,r as o}from"./decorators-CAnZVfEJ.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),o(),r(),s={title:`Components/General/Link`,component:n,parameters:{design:i(`1840:118089`),docs:{description:{component:`The "Link" component is a clickable element used to navigate the user to another page or section of the website. Links are styled differently from regular text, and should be easy to identify and consistent in style throughout the website. Links are an important part of website navigation and accessibility.`}}},args:{href:`https://redlight.dev`,children:`Text Link`,danger:!1,darkBackground:!1},argTypes:{children:{control:`text`},danger:{control:`boolean`},darkBackground:{control:`boolean`},size:{control:`radio`,options:[`regular`,`small`]},openInNewTab:{control:`boolean`},disabled:{control:`boolean`}}},c={},l={args:{size:`small`},parameters:{docs:{description:{story:`You can use smaller links for more subtle actions.`},source:{code:`<Link href='https://redlight.dev' size='small'>Text Link</Link>`}}}},u={args:{href:`/`,danger:!0},parameters:{docs:{description:{story:`Danger links can be used for actions that can result in potentially dangerous actions.`},source:{code:`<Link href='/' danger>Text Link</Link>`}}}},d={args:{href:`#same-tab`,openInNewTab:!1},parameters:{docs:{description:{story:`Links open in a new tab by default. Set "openInNewTab" to false to open them in the same tab, for example for links inside your own app.`},source:{code:`<Link href='/settings' openInNewTab={false}>Text Link</Link>`}}}},f={args:{darkBackground:!0},parameters:{docs:{description:{story:`If the background of the parent container is dark you can use the "darkBackground" property for better readability.`},source:{code:`<Link href='https://redlight.dev' darkBackground>Text Link</Link>`}}},decorators:[a]},p={args:{disabled:!0},parameters:{docs:{description:{story:`A disabled link is greyed out and has no address, so it can't be followed or focused. Screen readers announce it as a disabled link.`},source:{code:`<Link href='https://redlight.dev' disabled>Text Link</Link>`}}}},m=[`Default`,`Small`,`Danger`,`SameTab`,`DarkBackground`,`Disabled`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small'
  },
  parameters: {
    docs: {
      description: {
        story: 'You can use smaller links for more subtle actions.'
      },
      source: {
        code: "<Link href='https://redlight.dev' size='small'>Text Link</Link>"
      }
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    href: '/',
    danger: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Danger links can be used for actions that can result in potentially dangerous actions.'
      },
      source: {
        code: "<Link href='/' danger>Text Link</Link>"
      }
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    // A hash, so clicking it here doesn't navigate the Storybook frame away
    href: '#same-tab',
    openInNewTab: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Links open in a new tab by default. Set "openInNewTab" to false to open them in the same tab, for example for links inside your own app.'
      },
      source: {
        code: "<Link href='/settings' openInNewTab={false}>Text Link</Link>"
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    darkBackground: true
  },
  parameters: {
    docs: {
      description: {
        story: 'If the background of the parent container is dark you can use the "darkBackground" property for better readability.'
      },
      source: {
        code: "<Link href='https://redlight.dev' darkBackground>Text Link</Link>"
      }
    }
  },
  decorators: [DarkBackgroundCanvas]
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  parameters: {
    docs: {
      description: {
        story: 'A disabled link is greyed out and has no address, so it can\\'t be followed or focused. Screen readers announce it as a disabled link.'
      },
      source: {
        code: "<Link href='https://redlight.dev' disabled>Text Link</Link>"
      }
    }
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{u as Danger,f as DarkBackground,c as Default,p as Disabled,d as SameTab,l as Small,m as __namedExportsOrder,s as default};