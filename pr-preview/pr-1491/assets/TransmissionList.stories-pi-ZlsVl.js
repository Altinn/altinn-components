import{t}from"./transmissions-CHMyhekt.js";import{T as a}from"./TransmissionList-G2uIqmka.js";import"./iframe-D0AVSsIM.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BBh2fxEP.js";import"./Badge-BfMQ_pNZ.js";import"./Tooltip-1CbRJbcx.js";import"./ListItem-J2MoWJKX.js";import"./Input-CYXNDAge.js";import"./Avatar-BrHKixfg.js";import"./AvatarGroup-DBXe_5a3.js";import"./Heading-DzNY6hRR.js";import"./useHighlightedText-S41AchPC.js";import"./ChevronUp-D7cQ_jlS.js";import"./ChevronDown-B4wtr0Bl.js";import"./ChevronRight-Bsq0_UBG.js";import"./Section-B_Hrbem9.js";import"./Flex-UNZ9vlnh.js";import"./Typography-Bg4MfwXH.js";import"./AttachmentList-CQLcrB1X.js";import"./File-C9McIQ_J.js";import"./HiddenItems-D2fgCtVq.js";import"./SeenByLog-CkiYVj4W.js";import"./SeenByLogItem-BdPXXDX0.js";import"./Byline-D-VF9fht.js";import"./SeenByLogButton-CMr-5HVJ.js";import"./Divider-BNso3je6.js";import"./List-B9Lksau6.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
