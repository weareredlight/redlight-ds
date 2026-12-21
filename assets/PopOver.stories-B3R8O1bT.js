import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./createLucideIcon-CqFL7BJl.js";import{n as a,t as o}from"./Button-ZAQuNumC.js";import{n as s,t as c}from"./Flex-E_iIe-3y.js";import{n as l,t as u}from"./Text-Caz4c05c.js";import{n as d,t as f}from"./Input-COlvPKFc.js";import{n as p,t as m}from"./PopOver-CPjW3QkC.js";import{n as h,t as g}from"./figma-aZnNzCpy.js";import{r as _,t as v}from"./decorators-CAnZVfEJ.js";var y,b;function x(){return(x=e((()=>{r(),y={name:`ellipsis-vertical`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}],[`circle`,{cx:`12`,cy:`5`,r:`1`,key:`gxeob9`}],[`circle`,{cx:`12`,cy:`19`,r:`1`,key:`lyex9k`}]],aliases:[`more-vertical`]},y.node,b=i(y)})))()}var S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{x(),a(),d(),p(),l(),s(),_(),h(),S=n(),C=t(),w=()=>(0,S.jsx)(b,{width:14,height:14}),T={title:`Components/Overlays/PopOver`,component:m,parameters:{design:g(`1840:119693`),docs:{description:{component:`Popover enhances usability by offering supplementary details and allowing user input, making it an effective tool for presenting information and gathering input in a compact and focused manner.`}},backgrounds:{default:`gray`,values:[{name:`gray`,value:`var(--colors-neutral100)`}]}},decorators:[v],args:{align:`center`,side:`bottom`,sideOffset:5,trigger:(0,S.jsx)(o,{variant:`textOnly`,iconComponent:w,iconPosition:`iconOnly`,style:{borderRadius:`100%`}}),children:(0,S.jsx)(c,{direction:`column`,style:{padding:`1rem`},children:(0,S.jsx)(u,{variant:`textBlock`,children:`Your content...`})})},argTypes:{side:{control:`radio`,options:[`left`,`top`,`right`,`bottom`]},align:{control:`radio`,options:[`start`,`center`,`end`]},trigger:{control:!1},children:{control:!1}}},E={parameters:{docs:{source:{code:`
//Provide a trigger for the Popover. It can be whatever you want.
<PopOver trigger={<Button />} side='bottom' sideOffset={5}>
  ... Your content goes here
</PopOver>
`}}}},D={render:e=>(0,S.jsx)(c,{gap:`sm`,children:[`top`,`right`,`bottom`,`left`].map(t=>(0,C.createElement)(m,{...e,key:t,side:t,trigger:(0,S.jsx)(o,{variant:`secondary`,children:t})}))}),parameters:{docs:{description:{story:`Use "side" to choose where the popover opens, and "align" to line it up with the start, center or end of the trigger.`},source:{code:`
<PopOver trigger={<Button>top</Button>} side='top'>
  ... Your content goes here
</PopOver>
`}}}},O={args:{children:(0,S.jsxs)(c,{direction:`column`,align:`start`,gap:`sm`,style:{padding:`1rem`},children:[(0,S.jsx)(u,{variant:`h6`,color:`neutral800`,children:`Rename project`}),(0,S.jsx)(f,{id:`popover-project-name`,placeholder:`Project name`,onChange:()=>{}}),(0,S.jsx)(o,{size:`normal`,children:`Save`})]})},parameters:{docs:{description:{story:`The content can be anything, including inputs to gather quick feedback without leaving the page.`},source:{code:`
<PopOver trigger={<Button />}>
  <Flex direction='column' align='start' gap='sm'>
    <Text variant='h6'>Rename project</Text>
    <Input id='project-name' placeholder='Project name' onChange={updateName} />
    <Button>Save</Button>
  </Flex>
</PopOver>
`}}}},k=[`Default`,`Sides`,`WithForm`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`
//Provide a trigger for the Popover. It can be whatever you want.
<PopOver trigger={<Button />} side='bottom' sideOffset={5}>
  ... Your content goes here
</PopOver>
\`
      }
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <Flex gap='sm'>
      {(['top', 'right', 'bottom', 'left'] as const).map(side => <PopOver {...args} key={side} side={side} trigger={<Button variant='secondary'>{side}</Button>} />)}
    </Flex>,
  parameters: {
    docs: {
      description: {
        story: 'Use "side" to choose where the popover opens, and "align" to line it up with the start, center or end of the trigger.'
      },
      source: {
        code: \`
<PopOver trigger={<Button>top</Button>} side='top'>
  ... Your content goes here
</PopOver>
\`
      }
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Flex direction='column' align='start' gap='sm' style={{
      padding: '1rem'
    }}>
        <Text variant='h6' color='neutral800'>Rename project</Text>
        <Input id='popover-project-name' placeholder='Project name' onChange={() => {}} />
        <Button size='normal'>Save</Button>
      </Flex>
  },
  parameters: {
    docs: {
      description: {
        story: 'The content can be anything, including inputs to gather quick feedback without leaving the page.'
      },
      source: {
        code: \`
<PopOver trigger={<Button />}>
  <Flex direction='column' align='start' gap='sm'>
    <Text variant='h6'>Rename project</Text>
    <Input id='project-name' placeholder='Project name' onChange={updateName} />
    <Button>Save</Button>
  </Flex>
</PopOver>
\`
      }
    }
  }
}`,...O.parameters?.docs?.source}}}})))()}A();export{E as Default,D as Sides,O as WithForm,k as __namedExportsOrder,T as default};