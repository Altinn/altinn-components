import{t}from"./transmissions-DiF7kcQv.js";import{T as a}from"./TransmissionList-BCjx4Yz8.js";import"./iframe-Djj7nMx7.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-J3N0wzRN.js";import"./Badge-F8vg1oHu.js";import"./Tooltip-BrOTrN7O.js";import"./ListItem-D1v7ETEL.js";import"./Input-C_cWayf2.js";import"./Avatar-CHE3z6tU.js";import"./AvatarGroup-Kr_9EF3d.js";import"./Heading-BqR6wBtk.js";import"./useHighlightedText-C5bx2wc4.js";import"./ChevronUp-tStyo-Bw.js";import"./ChevronDown-NFD35AUZ.js";import"./ChevronRight-cpcT8Hoz.js";import"./Section-BaowqQPy.js";import"./Flex-DiQzZ4Y_.js";import"./Typography-bbezlo5e.js";import"./AttachmentList-B5gxZw9l.js";import"./File-CM5yknx7.js";import"./HiddenItems-BP-pj7Gb.js";import"./SeenByLog-CsOsdaS0.js";import"./SeenByLogItem-CyM5qPEg.js";import"./Byline-CeNsT2Rr.js";import"./SeenByLogButton-BVAMoB7v.js";import"./Divider-BWi017Mn.js";import"./List-G3ND3xo5.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
