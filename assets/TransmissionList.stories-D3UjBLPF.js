import{t}from"./transmissions-BCZT6_2g.js";import{T as a}from"./TransmissionList-C-s4Yz7j.js";import"./iframe-BNOeOh78.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-CtmC7mZc.js";import"./Badge-hfPD6Vnd.js";import"./Tooltip-BlAwg2U9.js";import"./ListItem-DgO7G_hM.js";import"./Input-CSo2fHRf.js";import"./Avatar-BPO6N3F-.js";import"./AvatarGroup-DNmjudL0.js";import"./Heading-BErIlZmX.js";import"./useHighlightedText-CsaUQIH0.js";import"./ChevronUp-CtUsy1Od.js";import"./ChevronDown-zL1wx2Nt.js";import"./ChevronRight-BCM_Z1ra.js";import"./Section-CbSifW_U.js";import"./Flex-CL8_e7DT.js";import"./Typography-BLs5c8nR.js";import"./AttachmentList-BNbwFgct.js";import"./File-HGNcr04E.js";import"./HiddenItems-CcD0cyr5.js";import"./SeenByLog-Cv7oxfn9.js";import"./SeenByLogItem-CZGnlLXB.js";import"./Byline-C4Ce4C72.js";import"./SeenByLogButton-BW8UBpXb.js";import"./Divider-BQiprCxT.js";import"./List-Cw-tbkcl.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
