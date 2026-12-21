import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./createLucideIcon-CqFL7BJl.js";import{i as a,n as o,r as s,t as c}from"./code-3KwjWjAw.js";import{n as l,t as u}from"./palette-DV4kSdyy.js";import{n as d,t as f}from"./Avatar-CKW5wYwP.js";import{n as p,t as m}from"./Select-DRn-xy8c.js";import{n as h,t as g}from"./figma-aZnNzCpy.js";var _,v;function y(){return(y=e((()=>{r(),_={name:`user-check`,size:24,node:[[`path`,{d:`m16 11 2 2 4-4`,key:`9rsbq5`}],[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]},_.node,v=i(_)})))()}var b,x;function S(){return(S=e((()=>{r(),b={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]},b.node,x=i(b)})))()}var C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{a(),o(),l(),y(),S(),C=t(),d(),p(),h(),w=n(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=[{value:`option1`,label:`Option 1`},{value:`option2`,label:`Option 2`},{value:`option3`,label:`Option 3`},{value:`option4`,label:`Option 4`},{value:`option5`,label:`Option 5`}],D=e=>{let[t,n]=(0,C.useState)(e.value);return(0,C.useEffect)(()=>n(e.value),[e.value]),(0,w.jsx)(m,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}})},O={title:`Components/Data Input/Select`,component:m,render:D,parameters:{design:g(`1840:119290`),docs:{description:{component:`Select inputs present a list of options from which a user can select one option, or several. A selected option can represent a value in a form, or can be used as an action to filter or sort existing content.`}}},args:{id:`select`,name:`select`,label:`This is the label`,description:`This is the description`,placeholder:`Please select an option`,value:null,state:`null`,options:E,getLabel:e=>e.label,getValue:e=>e.value,onChange:T()},argTypes:{state:{control:`radio`,options:[`null`,`error`,`dirty`,`disabled`]},variant:{control:`radio`,options:[`null`,`simple`]},type:{control:`radio`,options:[`string`,`number`]},fullWidth:{control:`boolean`}}},k={parameters:{docs:{source:{code:`
const myOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  ...
]

const [selectedVal, setSelectedVal] = useState(null)

return(
  <Select
    id='select'
    name='select'
    label='This is the label'
    description='This is the description'
    placeholder='Please select an option'
    onChange={e => setSelectedVal(e.target.value)}
    value={selectedVal}
    getLabel={option => option.label}
    getValue={option => option.value}
    options={myOptions}
  />
)
  `}}}},A={args:{id:`select-simple`,label:`Sort by`,description:void 0,variant:`simple`},parameters:{docs:{description:{story:`Simple selects can be used to filter or sort inside settings or tables.`}}}},j={args:{id:`select-empty-option`,value:`option1`,emptyOption:`None`},parameters:{docs:{description:{story:'Use "emptyOption" to add an option that clears the selection. Picking it sends `null` to `onChange`.'}}}},M={option1:(0,w.jsx)(x,{}),option2:(0,w.jsx)(v,{}),option3:(0,w.jsx)(s,{}),option4:(0,w.jsx)(c,{}),option5:(0,w.jsx)(u,{})},N={args:{id:`select-with-icons`,getPrefix:e=>M[e.value]},parameters:{docs:{description:{story:"Use `getPrefix` to show something before the label of each option in the list, like an icon (14px, as in Figma). The field shows only the label of the selected option."},source:{code:`
const myOptions = [
  { value: 'user', label: 'User', icon: <UserIcon /> },
  { value: 'admin', label: 'Admin', icon: <UserCheckIcon /> },
]

<Select
  id='role'
  placeholder='Choose a role'
  options={myOptions}
  value={role}
  onChange={e => setRole(e.target.value)}
  getLabel={option => option.label}
  getValue={option => option.value}
  getPrefix={option => option.icon}
/>
`}}}},P=[{value:`ana`,label:`Ana Silva`,photo:`https://picsum.photos/id/64/80/80`},{value:`joao`,label:`João Costa`,photo:`https://picsum.photos/id/91/80/80`},{value:`rita`,label:`Rita Matos`},{value:`tiago`,label:`Tiago Ferreira`}],F={args:{id:`select-with-avatars`,label:`Assignee`,description:void 0,placeholder:`Choose a person`,options:P,getPrefix:e=>(0,w.jsx)(f,{size:`small`,width:`20px`,name:e.label,url:P.find(t=>t.value===e.value)?.photo})},parameters:{docs:{description:{story:"The prefix can also be a small `Avatar`, for a list of people: `width='20px'` fits it in the option. Without a photo, it shows the initials."},source:{code:`
<Select
  id='assignee'
  label='Assignee'
  placeholder='Choose a person'
  options={users}
  value={assignee}
  onChange={e => setAssignee(e.target.value)}
  getLabel={user => user.name}
  getValue={user => user.id}
  getPrefix={user => <Avatar size='small' width='20px' name={user.name} url={user.photo} />}
/>
`}}}},I=[`Default`,`Simple`,`EmptyOption`,`WithIcons`,`WithAvatars`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`
const myOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  ...
]

const [selectedVal, setSelectedVal] = useState(null)

return(
  <Select
    id='select'
    name='select'
    label='This is the label'
    description='This is the description'
    placeholder='Please select an option'
    onChange={e => setSelectedVal(e.target.value)}
    value={selectedVal}
    getLabel={option => option.label}
    getValue={option => option.value}
    options={myOptions}
  />
)
  \`
      }
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'select-simple',
    label: 'Sort by',
    description: undefined,
    variant: 'simple'
  },
  parameters: {
    docs: {
      description: {
        story: 'Simple selects can be used to filter or sort inside settings or tables.'
      }
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'select-empty-option',
    value: 'option1',
    emptyOption: 'None'
  },
  parameters: {
    docs: {
      description: {
        story: 'Use "emptyOption" to add an option that clears the selection. Picking it sends \`null\` to \`onChange\`.'
      }
    }
  }
}`,...j.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'select-with-icons',
    getPrefix: option => optionIcons[option.value]
  },
  parameters: {
    docs: {
      description: {
        story: 'Use \`getPrefix\` to show something before the label of each option in the list, like an icon (14px, as in Figma). The field shows only the label of the selected option.'
      },
      source: {
        code: \`
const myOptions = [
  { value: 'user', label: 'User', icon: <UserIcon /> },
  { value: 'admin', label: 'Admin', icon: <UserCheckIcon /> },
]

<Select
  id='role'
  placeholder='Choose a role'
  options={myOptions}
  value={role}
  onChange={e => setRole(e.target.value)}
  getLabel={option => option.label}
  getValue={option => option.value}
  getPrefix={option => option.icon}
/>
\`
      }
    }
  }
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'select-with-avatars',
    label: 'Assignee',
    description: undefined,
    placeholder: 'Choose a person',
    options: users,
    getPrefix: option => <Avatar size='small' width='20px' name={option.label} url={users.find(user => user.value === option.value)?.photo} />
  },
  parameters: {
    docs: {
      description: {
        story: 'The prefix can also be a small \`Avatar\`, for a list of people: \`width=\\'20px\\'\` fits it in the option. Without a photo, it shows the initials.'
      },
      source: {
        code: \`
<Select
  id='assignee'
  label='Assignee'
  placeholder='Choose a person'
  options={users}
  value={assignee}
  onChange={e => setAssignee(e.target.value)}
  getLabel={user => user.name}
  getValue={user => user.id}
  getPrefix={user => <Avatar size='small' width='20px' name={user.name} url={user.photo} />}
/>
\`
      }
    }
  }
}`,...F.parameters?.docs?.source}}}})))()}L();export{k as Default,j as EmptyOption,A as Simple,F as WithAvatars,N as WithIcons,I as __namedExportsOrder,O as default};