import{t}from"./transmissions-BhVWQsj-.js";import{T as a}from"./TransmissionList-BB75CWgx.js";import"./iframe-4-R9Uchc.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BUFUnOm9.js";import"./Badge-DB6BSYpD.js";import"./Tooltip-CSapaPkU.js";import"./ListItem-DBI03jXs.js";import"./Input-5pdyh51B.js";import"./Avatar-DTc2m-L-.js";import"./AvatarGroup-CSIX7Hq2.js";import"./Heading-2J_OT7ek.js";import"./useHighlightedText-Dubxt6b6.js";import"./ChevronUp-xumTmmV-.js";import"./ChevronDown-eTmEI2jd.js";import"./ChevronRight-PFHj0LpJ.js";import"./Section-BOM3xlIu.js";import"./Flex-DGtox-id.js";import"./Typography-DERsI-Nh.js";import"./AttachmentList-DtYlxYRT.js";import"./File-Dv0UvHr0.js";import"./HiddenItems-DFePJguQ.js";import"./SeenByLog-CojgAkN5.js";import"./SeenByLogItem-DRwQ79-C.js";import"./Byline-DhoaaHlw.js";import"./SeenByLogButton-BxyTFIsw.js";import"./Divider-BQFvf5xs.js";import"./List-mmB1UxWU.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
