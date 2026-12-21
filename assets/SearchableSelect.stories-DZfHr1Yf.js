import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{t as n}from"./react-B6tGW3fj.js";import{t as r}from"./jsx-runtime-ATHzeHXA.js";import{n as i,t as a}from"./Avatar-CKW5wYwP.js";import{n as o,t as s}from"./SearchableSelect-222sOFw7.js";import{n as c,t as l}from"./figma-aZnNzCpy.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=t((()=>{u=e(n()),i(),o(),c(),d=r(),{fn:f}=__STORYBOOK_MODULE_TEST__,p=[{value:`option1`,label:`Option 1`},{value:`option2`,label:`Option 2`},{value:`option3`,label:`Option 3`},{value:`option4`,label:`Option 4`},{value:`option5`,label:`Option 5`}],m=(e,t)=>t?Array.isArray(e)?e:[]:typeof e==`string`?e:null,h=({isMulti:e,value:t,onChange:n,hasPills:r,options:i,onCreateOption:a,...o})=>{let[c,l]=(0,u.useState)(m(t,e)),[f,p]=(0,u.useState)([]);(0,u.useEffect)(()=>l(m(t,e)),[t,e]);let h=e=>{l(e),n(e)},g=a&&(t=>{let n={value:t.toLowerCase().replace(/\s+/g,`-`),label:t};p(e=>[...e,n]),h(e?[...m(c,!0),n.value]:n.value),a(t)}),_=[...i,...f];return e?(0,d.jsx)(s,{...o,options:_,onCreateOption:g,isMulti:!0,hasPills:r,value:Array.isArray(c)?c:[],onChange:h}):(0,d.jsx)(s,{...o,options:_,onCreateOption:g,value:typeof c==`string`?c:null,onChange:h})},g={title:`Components/Data Input/Searchable Select`,component:s,render:h,decorators:[e=>(0,d.jsx)(`div`,{style:{minHeight:`240px`},children:e()})],parameters:{design:l(`2981:1574`),layout:`centered`,docs:{source:{excludeDecorators:!0},description:{component:"SearchableSelect is a dropdown where users type to filter the options. It picks one option, or several with `isMulti`. For a short list with no search, use `Select`."}}},args:{name:`searchable-select`,label:`Pick an option`,options:p,value:null,onChange:f(),isMulti:!1,state:`null`},argTypes:{isMulti:{control:`boolean`},hasPills:{control:`boolean`,if:{arg:`isMulti`}},state:{control:`radio`,options:[`null`,`error`,`dirty`,`disabled`]},fullWidth:{control:`boolean`}}},_={parameters:{docs:{description:{story:`By default it picks one option. Type in the field to filter the options.`},source:{code:`
const myOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  ...
]

const [option, setOption] = useState<string | null>(null)

return (
  <SearchableSelect
    name='searchable-select'
    label='Pick an option'
    options={myOptions}
    value={option}
    onChange={setOption}
  />
)
`}}}},v={args:{isMulti:!0,label:`Pick some options`,value:[`option2`]},parameters:{docs:{description:{story:"With `isMulti` it picks several options: the menu stays open and a counter shows how many are selected. `value` and `onChange` then use an array."},source:{code:`
const [options, setOptions] = useState<string[]>(['option2'])

return (
  <SearchableSelect
    isMulti
    name='searchable-select'
    label='Pick some options'
    options={myOptions}
    value={options}
    onChange={setOptions}
  />
)
`}}}},y={args:{label:`Pick or add a tag`,onCreateOption:f()},parameters:{docs:{description:{story:"With `onCreateOption`, users can add an item that isn't in the options: type something that matches no option and pick 'Add \"…\"'. The component calls `onCreateOption` with the search, and the app adds the item to `options` and to `value`. Change the text with `createOptionLabel`. It works with `isMulti` too."},source:{code:`
const [tags, setTags] = useState(myOptions)
const [tag, setTag] = useState<string | null>(null)

return (
  <SearchableSelect
    name='tag'
    label='Pick or add a tag'
    options={tags}
    value={tag}
    onChange={setTag}
    onCreateOption={label => {
      const value = label.toLowerCase()
      setTags([...tags, { value, label }])
      setTag(value)
    }}
  />
)
`}}}},b={args:{isMulti:!0,hasPills:!0,label:`Pick some options`,value:[`option2`,`option4`]},parameters:{docs:{description:{story:"With `isMulti`, `hasPills` shows the selected options as pills below the field, instead of the counter."},source:{code:`
<SearchableSelect
  isMulti
  hasPills
  name='searchable-select'
  label='Pick some options'
  options={myOptions}
  value={options}
  onChange={setOptions}
/>
`}}}},x=[{value:`ana`,label:`Ana Silva`},{value:`joao`,label:`João Costa`},{value:`rita`,label:`Rita Matos`},{value:`tiago`,label:`Tiago Ferreira`}],S={ana:`https://picsum.photos/id/64/80/80`,joao:`https://picsum.photos/id/91/80/80`},C={args:{label:`Assignee`,placeholder:`Search a person...`,options:x,getPrefix:e=>(0,d.jsx)(a,{size:`small`,width:`20px`,name:e.label,url:S[e.value]})},parameters:{docs:{description:{story:"Like in `Select`, `getPrefix` shows something before the label of each option: a small `Avatar` (`width='20px'` fits it in the option) or an icon. It works with `isMulti` too."},source:{code:`
<SearchableSelect
  name='assignee'
  label='Assignee'
  placeholder='Search a person...'
  options={people}
  value={assignee}
  onChange={setAssignee}
  getPrefix={option => (
    <Avatar size='small' width='20px' name={option.label} url={photos[option.value]} />
  )}
/>
`}}}},w={args:{placeholder:`Search a country...`},parameters:{docs:{description:{story:`The placeholder shows while nothing is selected. It is "Search..." by default.`}}}},T={args:{state:`error`,errorMsg:`Pick an option`},parameters:{docs:{description:{story:'With `state="error"` the field turns red and shows the `errorMsg` below it.'}}}},E={args:{state:`dirty`,value:`option2`},parameters:{docs:{description:{story:`The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.`}}}},D={args:{state:`disabled`,value:`option2`},parameters:{docs:{description:{story:'With `state="disabled"` the selection cannot be changed.'}}}},O=[`Default`,`Multiple`,`CreateOption`,`WithPills`,`WithAvatars`,`Placeholder`,`Error`,`Dirty`,`Disabled`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'By default it picks one option. Type in the field to filter the options.'
      },
      source: {
        code: \`
const myOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  ...
]

const [option, setOption] = useState<string | null>(null)

return (
  <SearchableSelect
    name='searchable-select'
    label='Pick an option'
    options={myOptions}
    value={option}
    onChange={setOption}
  />
)
\`
      }
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    isMulti: true,
    label: 'Pick some options',
    value: ['option2']
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`isMulti\` it picks several options: the menu stays open and a counter shows how many are selected. \`value\` and \`onChange\` then use an array.'
      },
      source: {
        code: \`
const [options, setOptions] = useState<string[]>(['option2'])

return (
  <SearchableSelect
    isMulti
    name='searchable-select'
    label='Pick some options'
    options={myOptions}
    value={options}
    onChange={setOptions}
  />
)
\`
      }
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Pick or add a tag',
    onCreateOption: fn()
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`onCreateOption\`, users can add an item that isn\\'t in the options: type something that matches no option and pick \\'Add "…"\\'. The component calls \`onCreateOption\` with the search, and the app adds the item to \`options\` and to \`value\`. Change the text with \`createOptionLabel\`. It works with \`isMulti\` too.'
      },
      source: {
        code: \`
const [tags, setTags] = useState(myOptions)
const [tag, setTag] = useState<string | null>(null)

return (
  <SearchableSelect
    name='tag'
    label='Pick or add a tag'
    options={tags}
    value={tag}
    onChange={setTag}
    onCreateOption={label => {
      const value = label.toLowerCase()
      setTags([...tags, { value, label }])
      setTag(value)
    }}
  />
)
\`
      }
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    isMulti: true,
    hasPills: true,
    label: 'Pick some options',
    value: ['option2', 'option4']
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`isMulti\`, \`hasPills\` shows the selected options as pills below the field, instead of the counter.'
      },
      source: {
        code: \`
<SearchableSelect
  isMulti
  hasPills
  name='searchable-select'
  label='Pick some options'
  options={myOptions}
  value={options}
  onChange={setOptions}
/>
\`
      }
    }
  }
}`,...b.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Assignee',
    placeholder: 'Search a person...',
    options: people,
    getPrefix: option => <Avatar size='small' width='20px' name={option.label} url={photos[option.value]} />
  },
  parameters: {
    docs: {
      description: {
        story: 'Like in \`Select\`, \`getPrefix\` shows something before the label of each option: a small \`Avatar\` (\`width=\\'20px\\'\` fits it in the option) or an icon. It works with \`isMulti\` too.'
      },
      source: {
        code: \`
<SearchableSelect
  name='assignee'
  label='Assignee'
  placeholder='Search a person...'
  options={people}
  value={assignee}
  onChange={setAssignee}
  getPrefix={option => (
    <Avatar size='small' width='20px' name={option.label} url={photos[option.value]} />
  )}
/>
\`
      }
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search a country...'
  },
  parameters: {
    docs: {
      description: {
        story: 'The placeholder shows while nothing is selected. It is "Search..." by default.'
      }
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'error',
    errorMsg: 'Pick an option'
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`state="error"\` the field turns red and shows the \`errorMsg\` below it.'
      }
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'dirty',
    value: 'option2'
  },
  parameters: {
    docs: {
      description: {
        story: 'The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.'
      }
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'disabled',
    value: 'option2'
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`state="disabled"\` the selection cannot be changed.'
      }
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}k();export{y as CreateOption,_ as Default,E as Dirty,D as Disabled,T as Error,v as Multiple,w as Placeholder,C as WithAvatars,b as WithPills,O as __namedExportsOrder,g as default};