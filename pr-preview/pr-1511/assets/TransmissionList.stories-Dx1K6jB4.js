import{t}from"./transmissions-C5j0UkxG.js";import{T as a}from"./TransmissionList-Cy5Grx9K.js";import"./iframe-DE3weNsq.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-D9z_aJKv.js";import"./Badge-DY_rRxpo.js";import"./Tooltip-C7SBaYw0.js";import"./ListItem-D-kUsFxj.js";import"./Input-fUqQbCkm.js";import"./Avatar-uDpqu9cc.js";import"./AvatarGroup-BuRR-Dp6.js";import"./Heading-zLtUPi2J.js";import"./useHighlightedText-qT0c7sgl.js";import"./ChevronUp-C4UOaxRZ.js";import"./ChevronDown-CvL1u-l_.js";import"./ChevronRight-CSIQk79Y.js";import"./Section-BCqd4nPP.js";import"./Flex-CkyGYmDm.js";import"./Typography-BkwdneDT.js";import"./AttachmentList-C1GmIlvn.js";import"./File-ByoIz01J.js";import"./HiddenItems-Dfc2v9yN.js";import"./SeenByLog-DuYudpD8.js";import"./SeenByLogItem-D2NxnOa0.js";import"./Byline-DrwCyyl6.js";import"./SeenByLogButton-CuZnIk7t.js";import"./Divider-BBEiFm4z.js";import"./List-ChyqcQgX.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
