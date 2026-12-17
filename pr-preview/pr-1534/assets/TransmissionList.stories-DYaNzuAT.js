import{t}from"./transmissions-D4ZFHy3Z.js";import{T as a}from"./TransmissionList-CmY4kEoa.js";import"./iframe-CAAaziJe.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-DW0Bf7Js.js";import"./Badge-CgkfBtxH.js";import"./Tooltip-BodCEiSC.js";import"./ListItem-y8VzSKU_.js";import"./Input-dwLRjzZg.js";import"./Avatar-DcxqhCqt.js";import"./AvatarGroup-B4M1xFOS.js";import"./Heading-B6yUICpu.js";import"./useHighlightedText-D_pgxdaO.js";import"./ChevronUp-DldFxaOh.js";import"./ChevronDown-CsEChLqM.js";import"./ChevronRight-BD6CsJFs.js";import"./Section-ChOBpPNu.js";import"./Flex-D3V8aRtO.js";import"./Typography-LRbnna7P.js";import"./AttachmentList-DL-2h6Q6.js";import"./File-BfOUDklz.js";import"./HiddenItems-CjKSH7dD.js";import"./SeenByLog-DbqvSg8g.js";import"./SeenByLogItem-DPzhCHfX.js";import"./Byline-DEVGhC9c.js";import"./SeenByLogButton-Dr_hOCOt.js";import"./Divider-DGC2RrIH.js";import"./List-n8_GIVmZ.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
