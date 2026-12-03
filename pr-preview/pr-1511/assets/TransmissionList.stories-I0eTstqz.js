import{t}from"./transmissions-Dt1_vgsZ.js";import{T as a}from"./TransmissionList-BEEinZ_L.js";import"./iframe-C0g3yyJY.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-DuECWgDb.js";import"./Badge-t2XuBl6-.js";import"./Tooltip-BdLfWnHT.js";import"./ListItem-OuKrpJ6h.js";import"./Input-B-hdicoe.js";import"./Avatar-BZj6OKCf.js";import"./AvatarGroup-CQRpyszK.js";import"./Heading-EmJHD7KZ.js";import"./useHighlightedText-DmV_LBN0.js";import"./ChevronUp-phTNh0VM.js";import"./ChevronDown-CfHysUkm.js";import"./ChevronRight-C5zDYvyu.js";import"./Section-8MYidCvG.js";import"./Flex-4fr_bvzq.js";import"./Typography-CRCUaZsp.js";import"./AttachmentList-DG7R1OC6.js";import"./File-LaiMOSJ4.js";import"./HiddenItems-B0M5lggq.js";import"./SeenByLog-B9tUoG5E.js";import"./SeenByLogItem-Bldhcucr.js";import"./Byline-BjrKRZcz.js";import"./SeenByLogButton-DQwpOYqM.js";import"./Divider-B1V1NuKP.js";import"./List-CSFEvp3J.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
