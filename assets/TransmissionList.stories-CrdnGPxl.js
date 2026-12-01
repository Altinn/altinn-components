import{t}from"./transmissions-Dmq4veIl.js";import{T as a}from"./TransmissionList-Dc4UdfKD.js";import"./iframe-X8MDJgdP.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-CpVDStlH.js";import"./Badge-DH3uT9NW.js";import"./Tooltip-RwQQBcDL.js";import"./ListItem-CPfVB1fY.js";import"./Input-Dhj8An05.js";import"./Avatar-D8mJ0EyW.js";import"./AvatarGroup-AO7ZTHMV.js";import"./Heading-Di-_S6CK.js";import"./useHighlightedText-CChPacHo.js";import"./ChevronUp-zXQwZ-zb.js";import"./ChevronDown-CsyhxCi3.js";import"./ChevronRight-CUG81kIm.js";import"./Section-UddZoUWs.js";import"./Flex-Bww53x6J.js";import"./Typography-XJ-i_00H.js";import"./AttachmentList-D7A2fOS6.js";import"./File-CY1OQn1z.js";import"./HiddenItems-C7v_r0L7.js";import"./SeenByLog-BguTiDiT.js";import"./SeenByLogItem-DltVB4u4.js";import"./Byline-Cc60DbS2.js";import"./SeenByLogButton-D-N1-cHq.js";import"./Divider-BiPa7nFK.js";import"./List-BR-YnAtH.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
