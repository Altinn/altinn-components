import{t}from"./transmissions-CYLnXJko.js";import{T as a}from"./TransmissionList-BjeFRF6K.js";import"./iframe-DqSyBMGT.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BIF7yd60.js";import"./Badge-CIqwrVG2.js";import"./Tooltip-ClIXcbad.js";import"./ListItem-BDQqNYd1.js";import"./Input-BFZm6KaQ.js";import"./Avatar-DTTJ-Bd5.js";import"./AvatarGroup-DhAAxXsb.js";import"./Heading-HnyCx9kz.js";import"./useHighlightedText-qSgGyv2z.js";import"./ChevronUp-BtJ2hLSr.js";import"./ChevronDown-D1-xfY59.js";import"./ChevronRight-Duyu8k4p.js";import"./Section-D6H9ew_u.js";import"./Flex-CwAM5gie.js";import"./Typography-DaLgICdB.js";import"./AttachmentList-CoXMPqZZ.js";import"./File-DyDryW9u.js";import"./HiddenItems-CdsRaG04.js";import"./SeenByLog-CySHh28V.js";import"./SeenByLogItem-CULHAClG.js";import"./Byline-fymSlODt.js";import"./SeenByLogButton-BxruzDim.js";import"./Divider-CthqUlMA.js";import"./List-BtKVjncw.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
