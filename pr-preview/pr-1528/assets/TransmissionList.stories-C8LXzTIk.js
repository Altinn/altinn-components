import{t}from"./transmissions-Cq-wcGwD.js";import{T as a}from"./TransmissionList-sHa9qVna.js";import"./iframe-CcLz7zh4.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-aE3oOagr.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./ListItem-D5kDI_k-.js";import"./Input-Bwdn0dDJ.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./Heading-W20scA0X.js";import"./useHighlightedText-BkpfoeSv.js";import"./ChevronUp-BEMfF444.js";import"./ChevronDown-DZBxhdh_.js";import"./ChevronRight-DpwNIDq0.js";import"./Section-Dyso8U06.js";import"./Flex-BuxRmiXb.js";import"./Typography-Bt_mcOPF.js";import"./AttachmentList-D4p8JOEK.js";import"./File-DzLopkxR.js";import"./HiddenItems-C78-pY94.js";import"./SeenByLog-TN-I5Ifu.js";import"./SeenByLogItem-DqcvW7B8.js";import"./Byline-BwQ4Qubi.js";import"./SeenByLogButton-DoS89x0e.js";import"./Divider-oNank3xP.js";import"./List-DSgGGZJX.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
