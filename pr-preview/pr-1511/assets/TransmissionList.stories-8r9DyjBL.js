import{t}from"./transmissions-DtvjIY2i.js";import{T as a}from"./TransmissionList-CgKSVi8H.js";import"./iframe-DzRRTq0i.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-ZF1vqpQu.js";import"./Badge-ByPdKZ3x.js";import"./Tooltip-BJhisGML.js";import"./ListItem-Dr8Mo5O_.js";import"./Input-BfReZFE_.js";import"./Avatar-DvrbrSX0.js";import"./AvatarGroup-Da3UbA-i.js";import"./Heading-CnKTsUG7.js";import"./useHighlightedText-DWXfA_ot.js";import"./ChevronUp-DT2Nktyt.js";import"./ChevronDown-DowTcaXd.js";import"./ChevronRight-CzGiPgEL.js";import"./Section-Qh6yW97k.js";import"./Flex-0KEHBv7Z.js";import"./Typography-CDdn8VOR.js";import"./AttachmentList-hTGu5i0c.js";import"./File-hO6lKdUg.js";import"./HiddenItems-Cmoerj6-.js";import"./SeenByLog-DnnCj91_.js";import"./SeenByLogItem-Bm2RVCVW.js";import"./Byline-bg_0jZEc.js";import"./SeenByLogButton-Zt8GSlfj.js";import"./Divider-6ObPJ_L-.js";import"./List-DR3mVRfc.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
