import{t}from"./transmissions-WV_1ZHug.js";import{T as a}from"./TransmissionList-DYbNEhEm.js";import"./iframe-CKI-OX2s.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BhXBAQdE.js";import"./Badge-DbM_nK8I.js";import"./Tooltip-D1UOAZhd.js";import"./ListItem-CcHm8xt6.js";import"./Input-DHbXH0x7.js";import"./Avatar-BqTjEelF.js";import"./AvatarGroup-BVfQcsJT.js";import"./Heading-V6MiKGZq.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./ChevronUp-CC7IMpU8.js";import"./ChevronDown-_d1l42R-.js";import"./ChevronRight-DVH7aVaa.js";import"./Section-D9xhBcz7.js";import"./Flex-BiYkMix8.js";import"./Typography-DRzNNwHe.js";import"./AttachmentList-C4hlo2mI.js";import"./File-C6rAtQ_1.js";import"./HiddenItems-Drn-2jut.js";import"./SeenByLog-Cpek_daQ.js";import"./SeenByLogItem-CkeJIeMU.js";import"./Byline-Dgqj5RK9.js";import"./SeenByLogButton-BG2tFT68.js";import"./Divider-Dj5rinyp.js";import"./List-DgE6kOCh.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
