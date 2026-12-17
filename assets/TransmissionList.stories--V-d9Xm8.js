import{t}from"./transmissions-BgUrgSIZ.js";import{T as a}from"./TransmissionList-CX6qVRoT.js";import"./iframe-NUgjkEfS.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BKvF8HXF.js";import"./Badge-DW7koyh7.js";import"./Tooltip-bKI3Umme.js";import"./ListItem-BSVhnFPX.js";import"./Input-Cg0dN_Xx.js";import"./Avatar-C8SwabH6.js";import"./AvatarGroup-hrZLGGEc.js";import"./Heading-d3RSuiX9.js";import"./useHighlightedText-ByNGSwkh.js";import"./ChevronUp-Dn08ugOT.js";import"./ChevronDown-CEg4yjmw.js";import"./ChevronRight-Cg1PahcP.js";import"./Section-BHP2dbef.js";import"./Flex-DqLYSz6W.js";import"./Typography-CSSXHaNh.js";import"./AttachmentList-0R8OXDdk.js";import"./File-tFvMIYfU.js";import"./HiddenItems-CCPOdPkK.js";import"./SeenByLog-C7sTQbrZ.js";import"./SeenByLogItem-C62yhPnN.js";import"./Byline-DOZG_Iq4.js";import"./SeenByLogButton-CXPAdgih.js";import"./Divider-BSXNCo4h.js";import"./List-DE_GM-rI.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
