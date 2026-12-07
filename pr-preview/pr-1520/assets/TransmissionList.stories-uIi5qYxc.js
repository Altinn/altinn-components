import{t}from"./transmissions-BEzj9rJj.js";import{T as a}from"./TransmissionList-D_cYaR-o.js";import"./iframe-YeRSlJ9A.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-Ced7c57f.js";import"./Badge-CkzM_APF.js";import"./Tooltip-6XoXwlTt.js";import"./ListItem-CvwvkrXz.js";import"./Input-CmzwgBJm.js";import"./Avatar-BxK-zm77.js";import"./AvatarGroup-B_1cMmZx.js";import"./Heading-T0wCuiQy.js";import"./useHighlightedText-bxHcTkKK.js";import"./ChevronUp-BpmeXowt.js";import"./ChevronDown-Cqk_zww2.js";import"./ChevronRight-BBPQh7Fe.js";import"./Section-DIO8EMPZ.js";import"./Flex-UuIU89QQ.js";import"./Typography-u6q4tno2.js";import"./AttachmentList-oX98m9Tr.js";import"./File-eMxeJHv5.js";import"./HiddenItems-CyG8bUaq.js";import"./SeenByLog-DXvFRZ7R.js";import"./SeenByLogItem-BWaCllUD.js";import"./Byline-DVeZ6c-q.js";import"./SeenByLogButton-BhM4xCD5.js";import"./Divider-CFdPn9iE.js";import"./List-VPTy4wQI.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
