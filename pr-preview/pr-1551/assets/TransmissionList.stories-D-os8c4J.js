import{t}from"./transmissions-CUSK4wcI.js";import{T as a}from"./TransmissionList-D_T5WYXE.js";import"./iframe-JXjuslO6.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-Bo_yDpex.js";import"./Badge-NuUoPkqU.js";import"./Tooltip-BgIsr9PA.js";import"./ListItem-CACUpBqd.js";import"./Input-DeNiUCHa.js";import"./Avatar-C9p6tSQ6.js";import"./AvatarGroup-FW6nVCDc.js";import"./Heading-D3a_4i8V.js";import"./useHighlightedText-D6WNaydW.js";import"./ChevronUp-CKJ6CasO.js";import"./ChevronDown-uEuwFtvR.js";import"./ChevronRight-DoLJ3KTI.js";import"./Section-BhxivztD.js";import"./Flex-C37N_O5k.js";import"./Typography-JGGV451W.js";import"./AttachmentList-BhawG6xC.js";import"./File-BN-sgpgg.js";import"./HiddenItems-BzsmN729.js";import"./SeenByLog-CB9h6qqU.js";import"./SeenByLogItem-sKoe-8pB.js";import"./Byline-DM2DNZlU.js";import"./SeenByLogButton-CxHED0qS.js";import"./Divider-OEOXAYXO.js";import"./List-D1ZitFSp.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
