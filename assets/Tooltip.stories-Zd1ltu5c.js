import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./createLucideIcon-CqFL7BJl.js";import{n as a,t as o}from"./Button-ZAQuNumC.js";import{n as s,t as c}from"./Flex-E_iIe-3y.js";import{n as l,t as u}from"./Tooltip-pJ_jpyj4.js";import{n as d,t as f}from"./figma-aZnNzCpy.js";import{r as p,t as m}from"./decorators-CAnZVfEJ.js";var h,g;function _(){return(_=e((()=>{r(),h={name:`circle-question-mark`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3`,key:`1u773s`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`help-circle`,`circle-help`]},h.node,g=i(h)})))()}var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{_(),a(),l(),s(),p(),d(),v=n(),y=t(),b=()=>(0,v.jsx)(g,{width:`18`,height:`18`}),x={title:`Components/Overlays/Tooltip`,component:u,decorators:[m],parameters:{design:f(`1840:119633`),docs:{description:{component:`Small, contextual element that appears when the user hovers over or focuses a particular piece of content. It consists of a small box of text with an arrow pointing to that content, and provides additional information or context to the user.`}}},args:{content:`Hello world`,side:`right`,delay:50,children:(0,v.jsx)(o,{variant:`textOnly`,iconComponent:b,iconPosition:`right`,children:`Hover me`})},argTypes:{side:{control:`radio`,options:[`left`,`top`,`right`,`bottom`]},delay:{control:`number`},arrow:{control:`boolean`},children:{control:!1}}},S={parameters:{docs:{source:{code:`
<Tooltip content='Hello world' side='right' delay={50}>
  //Provide a trigger inside the Tooltip. It can be whatever you want.
  <Button />
</Tooltip>
  `}}}},C={render:e=>(0,v.jsx)(c,{gap:`sm`,children:[`top`,`right`,`bottom`,`left`].map(t=>(0,y.createElement)(u,{...e,key:t,side:t,content:`Tooltip on the ${t}`},(0,v.jsx)(o,{variant:`secondary`,children:t})))}),parameters:{docs:{description:{story:`Use "side" to choose where the tooltip shows. The arrow always points at the trigger.`},source:{code:`
<Tooltip content='Tooltip on the top' side='top'>
  <Button>top</Button>
</Tooltip>
  `}}}},w={args:{delay:700,content:`I took a while to show up`},parameters:{docs:{description:{story:`Use "delay" (in milliseconds) to wait before showing the tooltip, so it does not pop up while the cursor is just passing by.`}}}},T={args:{arrow:!1,content:`I have no arrow`},parameters:{docs:{description:{story:"Use `arrow={false}` to hide the arrow that points to the element."},source:{code:`<Tooltip content='I have no arrow' arrow={false}>...</Tooltip>`}}}},E=[`Default`,`Sides`,`Delay`,`WithoutArrow`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`
<Tooltip content='Hello world' side='right' delay={50}>
  //Provide a trigger inside the Tooltip. It can be whatever you want.
  <Button />
</Tooltip>
  \`
      }
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Flex gap='sm'>
      {(['top', 'right', 'bottom', 'left'] as const).map(side => <Tooltip {...args} key={side} side={side} content={\`Tooltip on the \${side}\`}>
          <Button variant='secondary'>{side}</Button>
        </Tooltip>)}
    </Flex>,
  parameters: {
    docs: {
      description: {
        story: 'Use "side" to choose where the tooltip shows. The arrow always points at the trigger.'
      },
      source: {
        code: \`
<Tooltip content='Tooltip on the top' side='top'>
  <Button>top</Button>
</Tooltip>
  \`
      }
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    delay: 700,
    content: 'I took a while to show up'
  },
  parameters: {
    docs: {
      description: {
        story: 'Use "delay" (in milliseconds) to wait before showing the tooltip, so it does not pop up while the cursor is just passing by.'
      }
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    arrow: false,
    content: 'I have no arrow'
  },
  parameters: {
    docs: {
      description: {
        story: 'Use \`arrow={false}\` to hide the arrow that points to the element.'
      },
      source: {
        code: "<Tooltip content='I have no arrow' arrow={false}>...</Tooltip>"
      }
    }
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{S as Default,w as Delay,C as Sides,T as WithoutArrow,E as __namedExportsOrder,x as default};