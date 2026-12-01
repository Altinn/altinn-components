import{t}from"./transmissions-0lyOEHgh.js";import{T as a}from"./TransmissionList-B3gRw_SF.js";import"./iframe-Dco0di1j.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-Dugw9jVl.js";import"./Badge-hVJTyXCt.js";import"./Tooltip-CLBX-XdA.js";import"./ListItem-QUHfJd-4.js";import"./Input-zsGNk5_W.js";import"./Avatar-BaAkznwy.js";import"./AvatarGroup-BNEp9dZs.js";import"./Heading-B4iGsUnd.js";import"./useHighlightedText-Dqx4j-wQ.js";import"./ChevronUp-DciDSstV.js";import"./ChevronDown-Bqxr3HzE.js";import"./ChevronRight-ZMrYTcry.js";import"./Section-CAtzw-eF.js";import"./Flex--o8rF4Wy.js";import"./Typography-DA2g1LY9.js";import"./AttachmentList-Wj4qHtmV.js";import"./File-CGhWYOfH.js";import"./HiddenItems-lH8rIs89.js";import"./SeenByLog-Dq1zfdaT.js";import"./SeenByLogItem-DwJTOMtM.js";import"./Byline-9c8dIH92.js";import"./SeenByLogButton-C8KuuSc_.js";import"./Divider-ChYMF7U6.js";import"./List-Bn8ih4SP.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
