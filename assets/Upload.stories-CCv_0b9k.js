import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./Upload-hS2gcvgd.js";import{n as r,t as i}from"./figma-aZnNzCpy.js";var a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),r(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Data Input/Upload`,component:n,parameters:{design:i(`1840:118954`),docs:{description:{component:`The Upload component allows users to upload files. It consists of a file input and a button to trigger the file input.`}}},args:{id:`upload-example`,placeholder:`Upload file`,buttonText:`Browse`,disabled:!1,onUpload:a()},argTypes:{size:{control:`radio`,options:[`normal`,`large`]},disabled:{control:`boolean`},state:{control:`radio`,options:[`null`,`error`]},fullWidth:{control:`boolean`},defaultFile:{control:!1}}},s={},c={args:{size:`large`,id:`large-upload-example`,description:`Max. 50mb`},parameters:{docs:{description:{story:`The large size has no button: the whole area opens the file picker.`}}}},l={args:{id:`default-file-upload-example`,defaultFile:new File([`Hello`],`report.pdf`,{type:`application/pdf`})},parameters:{docs:{description:{story:`Use "defaultFile" to show a file that was uploaded before.`},source:{code:`<Upload id='report' placeholder='Upload file' buttonText='Browse' defaultFile={savedFile} onUpload={uploadFile} />`}}}},u={args:{id:`disabled-upload-example`,disabled:!0},parameters:{docs:{description:{story:`A disabled Upload cannot open the file picker.`}}}},d={args:{id:`error-upload-example`,state:`error`,errorMsg:`The file must be smaller than 50mb`},parameters:{docs:{description:{story:'With `state="error"` the field turns red and shows `errorMsg` below it. In the large size, the message takes the place of the description.'}}}},f={args:{size:`large`,id:`large-error-upload-example`,placeholder:`Something went wrong...`,description:`Max. 50mb`,state:`error`,errorMsg:`The file must be smaller than 50mb`}},p={args:{id:`full-width-upload-example`,fullWidth:!0},parameters:{docs:{description:{story:`The Upload can occupy the full width of the parent container.`}}}},m=[`Normal`,`Large`,`WithDefaultFile`,`Disabled`,`Error`,`LargeError`,`FullWidth`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'large',
    id: 'large-upload-example',
    description: 'Max. 50mb'
  },
  parameters: {
    docs: {
      description: {
        story: 'The large size has no button: the whole area opens the file picker.'
      }
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'default-file-upload-example',
    defaultFile: new File(['Hello'], 'report.pdf', {
      type: 'application/pdf'
    })
  },
  parameters: {
    docs: {
      description: {
        story: 'Use "defaultFile" to show a file that was uploaded before.'
      },
      source: {
        code: "<Upload id='report' placeholder='Upload file' buttonText='Browse' defaultFile={savedFile} onUpload={uploadFile} />"
      }
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'disabled-upload-example',
    disabled: true
  },
  parameters: {
    docs: {
      description: {
        story: 'A disabled Upload cannot open the file picker.'
      }
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'error-upload-example',
    state: 'error',
    errorMsg: 'The file must be smaller than 50mb'
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`state="error"\` the field turns red and shows \`errorMsg\` below it. In the large size, the message takes the place of the description.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'large',
    id: 'large-error-upload-example',
    placeholder: 'Something went wrong...',
    description: 'Max. 50mb',
    state: 'error',
    errorMsg: 'The file must be smaller than 50mb'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'full-width-upload-example',
    fullWidth: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The Upload can occupy the full width of the parent container.'
      }
    }
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{u as Disabled,d as Error,p as FullWidth,c as Large,f as LargeError,s as Normal,l as WithDefaultFile,m as __namedExportsOrder,o as default};