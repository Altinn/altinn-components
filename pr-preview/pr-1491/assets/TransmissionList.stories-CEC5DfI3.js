import{t}from"./transmissions-sLLhr68J.js";import{T as a}from"./TransmissionList-BnUlAzK2.js";import"./iframe-C66-Y8Qg.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-DwtE2_JO.js";import"./Badge-CuQqBuVW.js";import"./Tooltip-DXxx8lTP.js";import"./ListItem-C1LsBC3q.js";import"./Input-CZ4-SwEF.js";import"./Avatar-BqbvlXcW.js";import"./AvatarGroup-CZANyuUw.js";import"./Heading-CyI0sZPN.js";import"./useHighlightedText-BeWjtLO_.js";import"./ChevronUp-BtgdC1sV.js";import"./ChevronDown-C1GJLmNO.js";import"./ChevronRight-BBpk_NGO.js";import"./Section-DQtnOhol.js";import"./Flex-BV_SHGZz.js";import"./Typography-akkBnW_9.js";import"./AttachmentList-D_Kep_7l.js";import"./File-C-mvWeX0.js";import"./HiddenItems-BCcvUkON.js";import"./SeenByLog-FGSL0DgF.js";import"./SeenByLogItem-2Vn-FFjP.js";import"./Byline-DJyPa3Ng.js";import"./SeenByLogButton-DLmW8_aI.js";import"./Divider-C6tIT2nI.js";import"./List-kGkhRxhH.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
