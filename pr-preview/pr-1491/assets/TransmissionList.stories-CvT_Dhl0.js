import{t}from"./transmissions-BpJbh4qr.js";import{T as a}from"./TransmissionList-56_7rL07.js";import"./iframe-BxWaoqj6.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BdYk8SJl.js";import"./Badge-D1--qa_C.js";import"./Tooltip-CK9GZcSm.js";import"./ListItem-CBfk8yHx.js";import"./Input-D9lwScMC.js";import"./Avatar-DLuAbd1f.js";import"./AvatarGroup-q3934wy9.js";import"./Heading-CVggwL1y.js";import"./useHighlightedText-Ce00kPv4.js";import"./ChevronUp-qghFeEn-.js";import"./ChevronDown-CW1ecCvx.js";import"./ChevronRight-DCNaUSF-.js";import"./Section-D0OTs8ua.js";import"./Flex-Bp8rOj83.js";import"./Typography-BzRcBAI3.js";import"./AttachmentList-BNijTWCy.js";import"./File-lKgQ5kzL.js";import"./HiddenItems-IRyRxfrU.js";import"./SeenByLog-BSJR_Pg6.js";import"./SeenByLogItem-Bw_w_vkX.js";import"./Byline-Cgqp2S4G.js";import"./SeenByLogButton-B_1_wLsB.js";import"./Divider-BCP22MOH.js";import"./List-CN0DHh04.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
