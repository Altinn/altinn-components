import{t}from"./transmissions-JPi8kx3q.js";import{T as a}from"./TransmissionList-Cc4t5ac_.js";import"./iframe-DZguErzD.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-DC36RIaz.js";import"./Badge-BX4fATgj.js";import"./Tooltip-Cn2i6NPo.js";import"./ListItem-0PpV9A-2.js";import"./Input-DhDIWdtc.js";import"./Avatar-CTkGL9bv.js";import"./AvatarGroup-mTr_Maj-.js";import"./Heading-CqOk9Q0G.js";import"./useHighlightedText-4Wp3wzqw.js";import"./ChevronUp-DM4Y-uuK.js";import"./ChevronDown-CD729TmQ.js";import"./ChevronRight-33lnCqNV.js";import"./Section-CMGm8ohA.js";import"./Flex-CIxbI3JB.js";import"./Typography-BlvnJhEr.js";import"./AttachmentList-dce3ePdc.js";import"./File-DuRs58ut.js";import"./HiddenItems-D4ArQuvu.js";import"./SeenByLog-Dtbjwq14.js";import"./SeenByLogItem-GsnyMbQT.js";import"./Byline-C8UhfCNm.js";import"./SeenByLogButton-DrO8Kk3w.js";import"./Divider-B8NQSRF4.js";import"./List-DUCRfxLe.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
