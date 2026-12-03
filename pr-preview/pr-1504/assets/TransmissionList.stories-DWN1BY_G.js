import{t}from"./transmissions-qSL4x9Rj.js";import{T as a}from"./TransmissionList-BB9Kf0FW.js";import"./iframe-eMdO7q2L.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BpiqGQ-0.js";import"./Badge-ClBwjEw0.js";import"./Tooltip-DeACC6ol.js";import"./ListItem-JM4lwr90.js";import"./Input-D8EkDnlX.js";import"./Avatar-D6HtZi8H.js";import"./AvatarGroup-5HOYHqNp.js";import"./Heading-Bu7o2VlL.js";import"./useHighlightedText-CIfMeX9m.js";import"./ChevronUp-CuF6LBLj.js";import"./ChevronDown-DP6F-MJe.js";import"./ChevronRight-wA4vwMx2.js";import"./Section-CfBij336.js";import"./Flex-DiW2Rk-J.js";import"./Typography-C9CurScP.js";import"./AttachmentList-n_ptK7Sg.js";import"./File-BGKp_EyD.js";import"./HiddenItems-CT8LEXpQ.js";import"./SeenByLog-C4jy6nLT.js";import"./SeenByLogItem-DRkzI1R8.js";import"./Byline-BF0r70Nu.js";import"./SeenByLogButton-DBaw2h7O.js";import"./Divider-CVzsq2Vo.js";import"./List-B1r1-rkV.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
