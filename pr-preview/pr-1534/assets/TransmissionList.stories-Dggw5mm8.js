import{t}from"./transmissions-cKgcvMHJ.js";import{T as a}from"./TransmissionList-DCqPZqwp.js";import"./iframe-vf5ixicp.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-DO48L4lw.js";import"./Badge-CGwnorrt.js";import"./Tooltip-wLb_8Axd.js";import"./ListItem-C1b6VaIl.js";import"./Input-AoWP1lt3.js";import"./Avatar-UlxDFEq5.js";import"./AvatarGroup-lXNRonnv.js";import"./Heading-BHNG5YII.js";import"./useHighlightedText-C53LbO-a.js";import"./ChevronUp-BJE1KEC0.js";import"./ChevronDown-B5QkuCoD.js";import"./ChevronRight-CkHSJA7N.js";import"./Section-CR1yofhd.js";import"./Flex-0ngLpnct.js";import"./Typography-BISKs74B.js";import"./AttachmentList-Dcc27PDA.js";import"./File-Cng6GD8N.js";import"./HiddenItems-DWxHP-Rq.js";import"./SeenByLog-CGvbWbMT.js";import"./SeenByLogItem-Cx6FauLX.js";import"./Byline-C14n1YSh.js";import"./SeenByLogButton-B2TrYJOB.js";import"./Divider-dVwH1D-L.js";import"./List-PVUEe1Eu.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
