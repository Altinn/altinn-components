import{t}from"./transmissions-CehBSbNA.js";import{T as a}from"./TransmissionList-B-IMhNqv.js";import"./iframe-BzcUUwto.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-Cx2lvg71.js";import"./Badge-Di-LCXde.js";import"./Tooltip-BwsxdHcQ.js";import"./ListItem-CBaY_dSI.js";import"./Input-BHKhPwjq.js";import"./Avatar-UHxEqLrY.js";import"./AvatarGroup-BwF3AUIs.js";import"./Heading-CXyqxiQZ.js";import"./useHighlightedText-DwwRnJS3.js";import"./ChevronUp-BoBTzbmv.js";import"./ChevronDown-Cet_AaC4.js";import"./ChevronRight-DVYoaSTg.js";import"./Section-B6G-lkEd.js";import"./Flex-Bs_vm4Hn.js";import"./Typography-BM0wOCHE.js";import"./AttachmentList-DZ4Jw7sa.js";import"./File-Ls95Jw_R.js";import"./HiddenItems-ClrXdod6.js";import"./SeenByLog-CMVSTvNz.js";import"./SeenByLogItem-C8PZ89fN.js";import"./Byline-BWR9J-M7.js";import"./SeenByLogButton-BNs9RKwR.js";import"./Divider-tbsxb0FN.js";import"./List-BR6gFapn.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
