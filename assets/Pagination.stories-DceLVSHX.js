import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./Pagination-DT0Zhkjy.js";import{n as a,t as o}from"./figma-aZnNzCpy.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{s=t(),r(),a(),c=n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=e=>{let[t,n]=(0,s.useState)(e.currentPage);return(0,s.useEffect)(()=>n(e.currentPage),[e.currentPage]),(0,c.jsx)(i,{...e,currentPage:t,onPageChange:t=>{n(t),e.onPageChange(t)}})},d=(e=``)=>`
() => {
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={10}
      onPageChange={setCurrentPage}${e}
    />
  )
}
`,f={title:`Components/Navigation/Pagination`,component:i,render:u,parameters:{design:o(`1840:119657`),docs:{description:{component:`Allows navigation through a large set of content or data that has been divided into multiple pages. It typically includes a series of numbered buttons that correspond to each page.`}}},args:{currentPage:1,totalPages:10,variant:`default`,onPageChange:l()},argTypes:{variant:{control:`radio`,options:[`default`,`minimal`]},currentPage:{control:{type:`number`,min:1}},totalPages:{control:{type:`number`,min:1}}}},p={parameters:{docs:{description:{story:`This is the default pagination component.`},source:{code:d()}}}},m={args:{variant:`minimal`},parameters:{docs:{description:{story:`This variation works for secondary pagination.`},source:{code:d(`
      variant='minimal'`)}}}},h={args:{totalPages:3},parameters:{docs:{description:{story:`With 4 pages or fewer, every page is shown.`}}}},g={args:{totalPages:50,currentPage:20},parameters:{docs:{description:{story:`With more pages, it shows the pages around the current one, followed by the last page.`}}}},_=[`Default`,`Minimal`,`FewPages`,`ManyPages`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'This is the default pagination component.'
      },
      source: {
        code: source()
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'minimal'
  },
  parameters: {
    docs: {
      description: {
        story: 'This variation works for secondary pagination.'
      },
      source: {
        code: source("\\n      variant='minimal'")
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    totalPages: 3
  },
  parameters: {
    docs: {
      description: {
        story: 'With 4 pages or fewer, every page is shown.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    totalPages: 50,
    currentPage: 20
  },
  parameters: {
    docs: {
      description: {
        story: 'With more pages, it shows the pages around the current one, followed by the last page.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{p as Default,h as FewPages,g as ManyPages,m as Minimal,_ as __namedExportsOrder,f as default};