import{t}from"./transmissions-C6hICA0d.js";import{T as a}from"./TransmissionList-BXcyoCCf.js";import"./iframe-CPORVPK8.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BiQSLw4U.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./ListItem-BiHgvECw.js";import"./Input-TVY7jdwj.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./Heading-BaVk7fgW.js";import"./useHighlightedText-DZMnP7Ga.js";import"./ChevronUp-BZhjovCI.js";import"./ChevronDown-Dmo-TVIB.js";import"./ChevronRight-B3aTFaX6.js";import"./Section-BAGs8RBS.js";import"./Flex-DNtsvorA.js";import"./Typography-Br8UBFzc.js";import"./AttachmentList-CPPZKWL2.js";import"./File-D4ZJQhp_.js";import"./HiddenItems-DmCdflLP.js";import"./SeenByLog-Cfx6z9m3.js";import"./SeenByLogItem-9zA0HXww.js";import"./Byline-Ci9_gwOc.js";import"./SeenByLogButton-Z9xiTwVh.js";import"./Divider-DlhPimGm.js";import"./List-CqJfrz-o.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
