import{t}from"./transmissions-CzpltUNx.js";import{T as a}from"./TransmissionList-DI71qLIu.js";import"./iframe-DVBLGhVg.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-1oiAGQwm.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./ListItem-DMOfbwus.js";import"./Input-B8Ap1BuG.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ChevronUp-Ic43CuOE.js";import"./ChevronDown-CyfTuFae.js";import"./ChevronRight-BT-5UNSI.js";import"./Section-Ccqgc8bv.js";import"./Flex-CfIMh9Fh.js";import"./Typography-CtIZlnsm.js";import"./AttachmentList-BTWFfKVo.js";import"./File-vR0rcnVZ.js";import"./HiddenItems-eVsJoU4E.js";import"./SeenByLog-BVKAZ3WI.js";import"./SeenByLogItem-hG53o2H4.js";import"./Byline-BZmbYSft.js";import"./SeenByLogButton-CRozZJqW.js";import"./Divider-DZw4LkER.js";import"./List-BLcPSVwq.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
