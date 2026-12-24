import{t}from"./transmissions-Bt1itWNE.js";import{T as a}from"./TransmissionList-L2w_9jaa.js";import"./iframe-k5EFpjK1.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BPbVCUHX.js";import"./Badge-DilXyUO9.js";import"./Tooltip-hAUsN-Z5.js";import"./ListItem-C09SU6Fh.js";import"./Input-Vc4fSVYy.js";import"./Avatar-DKaGLKir.js";import"./AvatarGroup-C1Fyem9_.js";import"./Heading-jZpdfNY8.js";import"./useHighlightedText-BFCAckf1.js";import"./ChevronUp-LGrxZgFV.js";import"./ChevronDown-DsXWHUeF.js";import"./ChevronRight-BfESjAU-.js";import"./Section-DuHFHZ3h.js";import"./Flex-B27rCANn.js";import"./Typography-BaJrv4Pd.js";import"./AttachmentList-BP1CkNlR.js";import"./File-CeEsxx5o.js";import"./HiddenItems-CxNe1Hh8.js";import"./SeenByLog-BoY-dyrC.js";import"./SeenByLogItem-BXQwlVH3.js";import"./Byline-Cav7b1Y6.js";import"./SeenByLogButton-CpbxcX9t.js";import"./Divider-Cf33sJpI.js";import"./List-Ce5VpKBp.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    items: transmissions.filter(item => item?.type?.value === 'submission') as TransmissionListProps['items']
  }
}`,...i.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    items: transmissions.filter(item => item?.type?.value !== 'submission') as TransmissionListProps['items']
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    items: [...(transmissions.slice(0, 1) as TransmissionListProps['items']), {
      id: 'hidden',
      byline: '4. oktober 2026 kl. 08.17',
      hiddenLabel: 'Forsendelse du ikke har tilgang til å se.'
    }]
  }
}`,...s.parameters?.docs?.source},description:{story:"A transmission the user isn't allowed to see. It keeps its date, but shows only `hiddenLabel` and can't be expanded.",...s.parameters?.docs?.description}}};export{r as Default,e as Incoming,i as Outgoing,s as WithHiddenTransmission,j as __namedExportsOrder,A as default};
