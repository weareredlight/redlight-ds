import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-ATHzeHXA.js";import{n,t as r}from"./Flex-E_iIe-3y.js";import{n as i,t as a}from"./Text-Caz4c05c.js";import{n as o,t as s}from"./Tabs-CGIcSPzT.js";import{n as c,t as l}from"./figma-aZnNzCpy.js";import{r as u,t as d}from"./decorators-CAnZVfEJ.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{o(),i(),n(),u(),c(),f=t(),p=e=>(0,f.jsx)(r,{direction:`column`,style:{padding:`2rem`},children:(0,f.jsx)(a,{variant:`textBlock`,children:`${e} Content...`})},e),m={title:`Components/Navigation/Tabs`,component:s,parameters:{design:l(`1840:118677`),docs:{description:{component:`The tab component is a navigation element used to display different sections or pages of content within a single interface. It typically consists of a row of tabs that users can click on to switch between different views. Each tab is associated with a specific piece of content, such as a page or section, and clicking on the tab displays the corresponding content. This includes using clear and descriptive labels for each tab, as well as providing visual cues to indicate which tab is currently active.`}},backgrounds:{default:`gray`,values:[{name:`gray`,value:`var(--colors-neutral100)`}]}},decorators:[d],args:{tabs:[{label:`Tab 1`},{label:`Tab 2`}],children:[p(`Tab 1`),p(`Tab 2`)]},argTypes:{align:{control:`radio`,options:[`null`,`left`,`right`]},children:{control:!1}}},h={parameters:{docs:{source:{code:`
  <Tabs tabs={[{ label: 'Tab 1' }, { label: 'Tab 2' }]}>
    <div>
    ... Tab 1 content goes here
    </div>
    <div>
    ... Tab 2 content goes here
    </div>
  </Tabs>
  `}}}},g=[`Overview`,`Members`,`Billing`,`Settings`],_={args:{tabs:g.map(e=>({label:e})),children:g.map(p)},parameters:{docs:{description:{story:`Each child is the content of the tab with the same position in "tabs".`}}}},v={args:{tabs:[{label:`Overview`},{label:`Members`},{label:`Billing`,disabled:!0}],children:[`Overview`,`Members`,`Billing`].map(p)},parameters:{docs:{description:{story:"A tab with `disabled: true` shows but can't be opened, with the mouse or the arrow keys."},source:{code:`
<Tabs tabs={[{ label: 'Overview' }, { label: 'Members' }, { label: 'Billing', disabled: true }]}>
  ...
</Tabs>
`}}}},y={args:{align:`left`},parameters:{docs:{description:{story:`By default the tabs fill the width of the content. Use "align" to keep them at the left or right instead.`},source:{code:`
  <Tabs align='left' tabs={[{ label: 'Tab 1' }, { label: 'Tab 2' }]}>
    ...
  </Tabs>
  `}}}},b={args:{align:`right`},parameters:{docs:{source:{code:`
  <Tabs align='right' tabs={[{ label: 'Tab 1' }, { label: 'Tab 2' }]}>
    ...
  </Tabs>
  `}}}},x=[`Default`,`ManyTabs`,`DisabledTab`,`AlignLeft`,`AlignRight`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`
  <Tabs tabs={[{ label: 'Tab 1' }, { label: 'Tab 2' }]}>
    <div>
    ... Tab 1 content goes here
    </div>
    <div>
    ... Tab 2 content goes here
    </div>
  </Tabs>
  \`
      }
    }
  }
}`,...h.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: manyTabs.map(label => ({
      label
    })),
    children: manyTabs.map(tabContent)
  },
  parameters: {
    docs: {
      description: {
        story: 'Each child is the content of the tab with the same position in "tabs".'
      }
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      label: 'Overview'
    }, {
      label: 'Members'
    }, {
      label: 'Billing',
      disabled: true
    }],
    children: ['Overview', 'Members', 'Billing'].map(tabContent)
  },
  parameters: {
    docs: {
      description: {
        story: 'A tab with \`disabled: true\` shows but can\\'t be opened, with the mouse or the arrow keys.'
      },
      source: {
        code: \`
<Tabs tabs={[{ label: 'Overview' }, { label: 'Members' }, { label: 'Billing', disabled: true }]}>
  ...
</Tabs>
\`
      }
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    align: 'left'
  },
  parameters: {
    docs: {
      description: {
        story: 'By default the tabs fill the width of the content. Use "align" to keep them at the left or right instead.'
      },
      source: {
        code: \`
  <Tabs align='left' tabs={[{ label: 'Tab 1' }, { label: 'Tab 2' }]}>
    ...
  </Tabs>
  \`
      }
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    align: 'right'
  },
  parameters: {
    docs: {
      source: {
        code: \`
  <Tabs align='right' tabs={[{ label: 'Tab 1' }, { label: 'Tab 2' }]}>
    ...
  </Tabs>
  \`
      }
    }
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{y as AlignLeft,b as AlignRight,h as Default,v as DisabledTab,_ as ManyTabs,x as __namedExportsOrder,m as default};