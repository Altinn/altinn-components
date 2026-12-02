import{t}from"./transmissions-BiChFdvy.js";import{T as a}from"./TransmissionList-Bdl0_ACP.js";import"./iframe-CegX3IH4.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-SwmUM25o.js";import"./Badge-BIDIVw4c.js";import"./Tooltip-BSOZPoWY.js";import"./ListItem-_EP_FL1r.js";import"./Input-CY8QbEGH.js";import"./Avatar-DvIRNtFD.js";import"./AvatarGroup-ZhbfQVbg.js";import"./Heading-DbcoKLCF.js";import"./useHighlightedText-BRn3Y6eP.js";import"./ChevronUp-BOl-4Zsf.js";import"./ChevronDown-BIZ_R_15.js";import"./ChevronRight-DBwq3XHL.js";import"./Section-BaIFrA_2.js";import"./Flex-BLK_vuJb.js";import"./Typography-BpdVjn0E.js";import"./AttachmentList-R0bLL52T.js";import"./File-DONGErcf.js";import"./HiddenItems-BfqxxMDR.js";import"./SeenByLog-dkR9X2Ej.js";import"./SeenByLogItem-Cp2jSjJH.js";import"./Byline-liRwvxvc.js";import"./SeenByLogButton-BcfKDvth.js";import"./Divider-QYKRDixQ.js";import"./List-43VV_vQ7.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
