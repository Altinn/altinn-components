import{t}from"./transmissions-B4iWCLQZ.js";import{T as a}from"./TransmissionList-Cy6TIuyD.js";import"./iframe-BTWir5IU.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-Bcy9vDsF.js";import"./Badge-z0xijDXB.js";import"./Tooltip-iMNIGniE.js";import"./ListItem-CFyw2Nip.js";import"./Input-BrzBtY8k.js";import"./Avatar-DPg1SabW.js";import"./AvatarGroup-DwNjxdz3.js";import"./Heading-BYAitL4A.js";import"./useHighlightedText-Di8H32Nj.js";import"./ChevronUp-DHcNaLQA.js";import"./ChevronDown-DnhCE_5V.js";import"./ChevronRight-BTJafNW-.js";import"./Section-JigtI2pL.js";import"./Flex-BGE8J0yZ.js";import"./Typography-D5YFZi7K.js";import"./AttachmentList-CRBz0EC2.js";import"./File-jE66Iq9Z.js";import"./HiddenItems-D7KD49eq.js";import"./SeenByLog-B6rxu4-c.js";import"./SeenByLogItem-DvPncYFI.js";import"./Byline-DGUEAqzh.js";import"./SeenByLogButton-fR3t1is3.js";import"./Divider-ChKmVCy5.js";import"./List-BvDoA6nC.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
