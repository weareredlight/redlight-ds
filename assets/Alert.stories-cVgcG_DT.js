import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-ATHzeHXA.js";import{n,r,t as i}from"./Alert-BTcptSYC.js";import{n as a,t as o}from"./Button-ZAQuNumC.js";import{n as s,t as c}from"./figma-aZnNzCpy.js";import{r as l,t as u}from"./decorators-CAnZVfEJ.js";var d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),a(),l(),s(),d=t(),f={success:`success`,error:`danger`,info:`primary`},p=({id:e,type:t,title:n,description:a,options:s})=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(o,{variant:f[t],onClick:()=>i[t](n,a,{...s,containerId:e}),children:`Click me`}),(0,d.jsx)(r,{containerId:e})]}),m=(e,t=``)=>`
const MyComponent = () => {
  // Create a function to display the alert
  const showAlert = () => {
    // Use the function alert() then provide the type of the alert
    alert.${e.type}(
      '${e.title}',
      '${e.description}',${t?`\n      ${t}`:``}
    )
  }
  return (
    {/* The function can be triggered by a button or any other custom condition */}
    <Button onClick={showAlert}>Click me</Button>
  )
}

__________________________________________________________________________________

import { ToastContainer } from '@weareredlight/design-system'

const App = () => {
  return (
    ...
    {/* This should be placed on the project root */}
    <ToastContainer />
    ...
  )
}
`,h={title:`Components/Overlays/Alert`,component:p,decorators:[u],parameters:{design:c(`747:3844`),docs:{description:{component:`Feedback mechanism used to communicate important information to the user. It appears as a small, non-intrusive notification or "toaster" that appears on the screen, and provides information about an event or action that has occurred.`}}},args:{id:`info-alert`,type:`info`,title:`Info Alert`,description:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Posuere urna ha.`},argTypes:{id:{table:{disable:!0}},type:{control:`radio`,options:[`success`,`error`,`info`],description:`Select the function for the appropriate alert type`,table:{defaultValue:{summary:`info`}}},title:{control:`text`,description:`The title of the alert`},description:{control:`text`,description:`The description of the alert`},options:{control:`object`,description:`Any react-toastify option (fkhadra.github.io/react-toastify), merged over the defaults`}}},g={parameters:{docs:{source:{code:m(h.args)}}}},_={id:`success-alert`,type:`success`,title:`Saved`,description:`Your changes were saved.`},v={args:_,parameters:{docs:{description:{story:"Use `alert.success` to confirm that an action completed."},source:{code:m(_)}}}},y={id:`error-alert`,type:`error`,title:`Something went wrong`,description:`We could not save your changes. Please try again.`},b={args:y,parameters:{docs:{description:{story:"Use `alert.error` when an action failed."},source:{code:m(y)}}}},x={id:`custom-options-alert`,type:`info`,title:`Custom options`,description:`This alert shows at the bottom and stays for 8 seconds.`,options:{position:`bottom-right`,autoClose:8e3}},S={args:x,parameters:{docs:{description:{story:"The third argument takes any react-toastify option, such as `position` or `autoClose`."},source:{code:m(x,`{ position: 'bottom-right', autoClose: 8000 }`)}}}},C=[`Default`,`Success`,`Error`,`CustomOptions`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: alertSource(meta.args)
      }
    }
  }
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: successArgs,
  parameters: {
    docs: {
      description: {
        story: 'Use \`alert.success\` to confirm that an action completed.'
      },
      source: {
        code: alertSource(successArgs)
      }
    }
  }
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: errorArgs,
  parameters: {
    docs: {
      description: {
        story: 'Use \`alert.error\` when an action failed.'
      },
      source: {
        code: alertSource(errorArgs)
      }
    }
  }
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: customOptionsArgs,
  parameters: {
    docs: {
      description: {
        story: 'The third argument takes any react-toastify option, such as \`position\` or \`autoClose\`.'
      },
      source: {
        code: alertSource(customOptionsArgs, "{ position: 'bottom-right', autoClose: 8000 }")
      }
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as CustomOptions,g as Default,b as Error,v as Success,C as __namedExportsOrder,h as default};