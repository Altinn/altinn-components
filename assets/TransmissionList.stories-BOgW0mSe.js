import{t}from"./transmissions-TnID7LpD.js";import{T as a}from"./TransmissionList-2f_QicfA.js";import"./iframe-ECh6I65M.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-CP8LUzFL.js";import"./Badge-B8D6Ty8C.js";import"./Tooltip-BfUi6ubS.js";import"./ListItem-Dg4b_4d6.js";import"./Input-DOv10o5l.js";import"./Avatar-Lpn5cNSv.js";import"./AvatarGroup-ROrb_UQN.js";import"./Heading-lWNBrLrt.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./ChevronUp-DQmK1GAk.js";import"./ChevronDown-XO8U9x7M.js";import"./ChevronRight-CJJwH2do.js";import"./Section-CwZw6SXP.js";import"./Flex-Bi05-Rf6.js";import"./Typography-B5fIEvsu.js";import"./AttachmentList-6_6l0TsO.js";import"./File-BbxEAF8z.js";import"./HiddenItems-BenMRcbs.js";import"./SeenByLog-DAKEg1Ll.js";import"./SeenByLogItem-By6A2drp.js";import"./Byline-DFCZ3dzp.js";import"./SeenByLogButton-DfM5EeEW.js";import"./Divider-CiBdOiSP.js";import"./List-Dzyupewr.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
