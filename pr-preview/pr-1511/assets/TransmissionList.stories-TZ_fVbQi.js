import{t}from"./transmissions-Cz2Gareu.js";import{T as a}from"./TransmissionList-BSVi25nd.js";import"./iframe-C46QQvZW.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-DGkW9l-w.js";import"./Badge-DeRvBitZ.js";import"./Tooltip-B2JRNLJb.js";import"./ListItem-BxqO7nTi.js";import"./Input-BCVIyxsJ.js";import"./Avatar-Db2ed2uU.js";import"./AvatarGroup-B4ld7SaB.js";import"./Heading-DfsSFnmA.js";import"./useHighlightedText-DWZLfV81.js";import"./ChevronUp-CRgr8MA5.js";import"./ChevronDown-CqkHxWPV.js";import"./ChevronRight-q1S9DEAI.js";import"./Section-BdO1JzAc.js";import"./Flex-DTdLgBtO.js";import"./Typography-DH91-W4s.js";import"./AttachmentList-D59OGfmM.js";import"./File-CI2DX-wq.js";import"./HiddenItems-DoFmVDZH.js";import"./SeenByLog-XYRMuTmq.js";import"./SeenByLogItem-B_fg20vz.js";import"./Byline-BFHK_2rB.js";import"./SeenByLogButton-BLr87jVt.js";import"./Divider-DkBMKZtz.js";import"./List-DqXKvQOP.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
