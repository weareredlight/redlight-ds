import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-B6tGW3fj.js";import{t as n}from"./jsx-runtime-ATHzeHXA.js";import{n as r,t as i}from"./Button-ZAQuNumC.js";import{n as a,t as o}from"./Input-COlvPKFc.js";import{n as s,t as c}from"./Modal-DP0nd1xL.js";import{n as l,t as u}from"./TextArea-CRzcb8Zp.js";import{n as d,t as f}from"./figma-aZnNzCpy.js";import{r as p,t as m}from"./decorators-CAnZVfEJ.js";var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{h=t(),r(),a(),s(),l(),p(),d(),g=n(),{fn:_}=__STORYBOOK_MODULE_TEST__,v=e=>{let[t,n]=(0,h.useState)(e.open);return(0,h.useEffect)(()=>n(e.open),[e.open]),(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(i,{onClick:()=>n(!0),children:`Open Modal`}),(0,g.jsx)(c,{...e,open:t,closeFn:()=>{n(!1),e.closeFn()}})]})},y={title:`Components/Overlays/Modal`,component:c,render:v,decorators:[m],parameters:{design:f(`1761:8407`),docs:{description:{component:`Overlay window that appears in front of the main content of a page or application. Commonly used to display additional information or to prompt the user to perform an action or make a decision. It can be triggered by clicking a button or link.`}}},args:{open:!1,title:`Modal Title`,description:`Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.`,closeFn:_()},argTypes:{open:{control:`boolean`},renderTrigger:{control:!1},children:{control:!1}}},b={parameters:{docs:{description:{story:`The Modal component is used to display additional information or to prompt the user to perform an action or make a decision. It closes with the close icon, the Escape key or a click outside.`},source:{code:`
() => {
  // Create a state to control the modal
  const [openModal, setOpenModal] = useState(false)

  return (
    <>
      {/* Button to open the modal */}
      <Button onClick={() => setOpenModal(true)}>Open Modal</Button>

      {/* Modal component */}
      <Modal
        open={openModal}
        title='Modal Title'
        description='Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
        closeFn={() => setOpenModal(false)}
      />
    </>
  )
}`}}}},x={args:{title:`Custom Modal Title`,description:``,children:(0,g.jsxs)(`form`,{children:[(0,g.jsx)(o,{id:`modal-name`,type:`text`,label:`Name`,placeholder:`Enter your name`,onChange:()=>{},style:{marginBottom:`var(--space-sm)`}}),(0,g.jsx)(o,{id:`modal-email`,type:`email`,label:`Email`,placeholder:`Enter your email`,onChange:()=>{},style:{marginBottom:`var(--space-sm)`}}),(0,g.jsx)(u,{id:`modal-message`,label:`Message`,placeholder:`Enter your message`,onChange:()=>{},style:{marginBottom:`var(--space-sm)`}})]})},parameters:{docs:{description:{story:`You can add custom content inside the modal by placing it inside the Modal component.`},source:{code:`
() => {
  // Create a state to control the modal
  const [openModal, setOpenModal] = useState(false)

  return (
    <>
      {/* Button to open the modal */}
      <Button onClick={() => setOpenModal(true)}>Open Modal</Button>

      {/* Modal component */}
      <Modal
        open={openModal}
        title='Modal Title'
        closeFn={() => setOpenModal(false)}
      >
        {/* Add custom content inside the modal */}
        <Form />
      </Modal>
    </>
  )
}`}}}},S=e=>{let[t,n]=(0,h.useState)(!1);return(0,g.jsx)(c,{...e,open:t,renderTrigger:()=>(0,g.jsx)(i,{onClick:()=>n(!0),children:`Open Modal`}),closeFn:()=>{n(!1),e.closeFn()}})},C={render:S,parameters:{docs:{description:{story:"Pass the trigger through `renderTrigger` instead of rendering it next to the modal. It is wired to the modal for screen readers, but you still open the modal from its `onClick`."},source:{code:`
() => {
  const [openModal, setOpenModal] = useState(false)

  return (
    <Modal
      open={openModal}
      title='Modal Title'
      renderTrigger={() => <Button onClick={() => setOpenModal(true)}>Open Modal</Button>}
      closeFn={() => setOpenModal(false)}
    />
  )
}`}}}},w=[`Default`,`CustomContent`,`WithTrigger`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'The Modal component is used to display additional information or to prompt the user to perform an action or make a decision. It closes with the close icon, the Escape key or a click outside.'
      },
      source: {
        code: \`
() => {
  // Create a state to control the modal
  const [openModal, setOpenModal] = useState(false)

  return (
    <>
      {/* Button to open the modal */}
      <Button onClick={() => setOpenModal(true)}>Open Modal</Button>

      {/* Modal component */}
      <Modal
        open={openModal}
        title='Modal Title'
        description='Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
        closeFn={() => setOpenModal(false)}
      />
    </>
  )
}\`
      }
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Custom Modal Title',
    description: '',
    children: <form>
        <Input id='modal-name' type='text' label='Name' placeholder='Enter your name' onChange={() => {}} style={{
        marginBottom: 'var(--space-sm)'
      }} />
        <Input id='modal-email' type='email' label='Email' placeholder='Enter your email' onChange={() => {}} style={{
        marginBottom: 'var(--space-sm)'
      }} />
        <TextArea id='modal-message' label='Message' placeholder='Enter your message' onChange={() => {}} style={{
        marginBottom: 'var(--space-sm)'
      }} />
      </form>
  },
  parameters: {
    docs: {
      description: {
        story: 'You can add custom content inside the modal by placing it inside the Modal component.'
      },
      source: {
        code: \`
() => {
  // Create a state to control the modal
  const [openModal, setOpenModal] = useState(false)

  return (
    <>
      {/* Button to open the modal */}
      <Button onClick={() => setOpenModal(true)}>Open Modal</Button>

      {/* Modal component */}
      <Modal
        open={openModal}
        title='Modal Title'
        closeFn={() => setOpenModal(false)}
      >
        {/* Add custom content inside the modal */}
        <Form />
      </Modal>
    </>
  )
}\`
      }
    }
  }
}`,...x.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: TriggerTemplate,
  parameters: {
    docs: {
      description: {
        story: 'Pass the trigger through \`renderTrigger\` instead of rendering it next to the modal. It is wired to the modal for screen readers, but you still open the modal from its \`onClick\`.'
      },
      source: {
        code: \`
() => {
  const [openModal, setOpenModal] = useState(false)

  return (
    <Modal
      open={openModal}
      title='Modal Title'
      renderTrigger={() => <Button onClick={() => setOpenModal(true)}>Open Modal</Button>}
      closeFn={() => setOpenModal(false)}
    />
  )
}\`
      }
    }
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{x as CustomContent,b as Default,C as WithTrigger,w as __namedExportsOrder,y as default};