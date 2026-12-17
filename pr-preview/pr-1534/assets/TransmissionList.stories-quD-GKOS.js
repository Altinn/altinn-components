import{t}from"./transmissions-4ZMGCmYY.js";import{T as a}from"./TransmissionList-DpB3rADb.js";import"./iframe-5yZXLsCU.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-B9IEvODp.js";import"./Badge-DEzNzXo_.js";import"./Tooltip-gglAaqp1.js";import"./ListItem-BmPo1MrQ.js";import"./Input-DbnvT-KQ.js";import"./Avatar-NMm3MqV9.js";import"./AvatarGroup-CQjVLjEX.js";import"./Heading-Dn2N-Adq.js";import"./useHighlightedText-B44OQ3yR.js";import"./ChevronUp-DNwqi_Ah.js";import"./ChevronDown-DLvSej3E.js";import"./ChevronRight-C4lcAH7c.js";import"./Section-BymQuMuL.js";import"./Flex-BeCcJi57.js";import"./Typography-biBoiuDU.js";import"./AttachmentList-UpQcRy3L.js";import"./File-1XYXguLz.js";import"./HiddenItems-CGxFDbhb.js";import"./SeenByLog-DwTcD8dN.js";import"./SeenByLogItem-CW0VG1no.js";import"./Byline-D0NZ0Y2u.js";import"./SeenByLogButton-BC0LOwur.js";import"./Divider-m4c30mxh.js";import"./List-DDIB6PLQ.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
