import{t}from"./transmissions-BpnuFnEC.js";import{T as a}from"./TransmissionList-BXQyHg7T.js";import"./iframe-BxCoyIs_.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-5zznDyFt.js";import"./Badge-CO6Ai-nU.js";import"./Tooltip-CpzW5bfS.js";import"./ListItem-DH9lwa_P.js";import"./Input-DA5jXNk5.js";import"./Avatar-B9LY_EYt.js";import"./AvatarGroup-DGXCFp-b.js";import"./Heading-DfmWh6wM.js";import"./useHighlightedText-Qh0BUsG-.js";import"./ChevronUp-CZOlLW5l.js";import"./ChevronDown-DQl_8smq.js";import"./ChevronRight-wZzul9rX.js";import"./Section-DQdsCZWC.js";import"./Flex-B5PwQ_Hx.js";import"./Typography-Bj0Txfqu.js";import"./AttachmentList-BxolSI_5.js";import"./File-jA9vKnFu.js";import"./HiddenItems-C0Lzw4Vv.js";import"./SeenByLog-THKqt7N5.js";import"./SeenByLogItem-DXBia0qW.js";import"./Byline-ChShR44s.js";import"./SeenByLogButton-D6018wEi.js";import"./Divider-Dxx7-PRW.js";import"./List-DjgQmpDs.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
