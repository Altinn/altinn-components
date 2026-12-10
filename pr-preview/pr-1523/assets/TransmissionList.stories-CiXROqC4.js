import{t}from"./transmissions-BNCbV3G4.js";import{T as a}from"./TransmissionList-DYWf0u44.js";import"./iframe-CI2DOTSa.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-CX35IPsP.js";import"./Badge-BvcYdZHl.js";import"./Tooltip-Bz9zpbxy.js";import"./ListItem-CM0uageR.js";import"./Input-DwENvugx.js";import"./Avatar-B--3hL2w.js";import"./AvatarGroup-BKhrKcm9.js";import"./Heading-DXdw1r5U.js";import"./useHighlightedText-CbfmAxv-.js";import"./ChevronUp-BofmL045.js";import"./ChevronDown-Dr9FGYtM.js";import"./ChevronRight-CKWuyEpl.js";import"./Section-CpYS8ejN.js";import"./Flex-BfAY-K5l.js";import"./Typography-BxEcaSQX.js";import"./AttachmentList-D_C9ZHge.js";import"./File-DG64nA88.js";import"./HiddenItems-CS9hJG98.js";import"./SeenByLog-BwyqogC2.js";import"./SeenByLogItem-DMefil1p.js";import"./Byline-ni5e_acl.js";import"./SeenByLogButton-BV72lzQi.js";import"./Divider-CnEhCSb2.js";import"./List-CJMt6K8A.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
