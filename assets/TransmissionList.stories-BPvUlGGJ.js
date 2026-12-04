import{t}from"./transmissions-BQ1M9ulE.js";import{T as a}from"./TransmissionList-CNbYVMOa.js";import"./iframe-D8hOO0dM.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-DwiFzm-q.js";import"./Badge-C4UlujNp.js";import"./Tooltip-BqpqMCAr.js";import"./ListItem-BJmcaZHN.js";import"./Input-o-jMmMi3.js";import"./Avatar-288Ghe-k.js";import"./AvatarGroup-BNEz0P1g.js";import"./Heading-DSlenZS3.js";import"./useHighlightedText-CvJWWShj.js";import"./ChevronUp-BBawrnfq.js";import"./ChevronDown-nz_79_j9.js";import"./ChevronRight-CDKpWj79.js";import"./Section-DzjSW4sl.js";import"./Flex-BCXfFWh6.js";import"./Typography-ShrJiowu.js";import"./AttachmentList-7KKh4GCA.js";import"./File-DgCZCm0M.js";import"./HiddenItems-CP8miQ1A.js";import"./SeenByLog-BoUv3_MU.js";import"./SeenByLogItem-DSEySk4b.js";import"./Byline-izei_Iwi.js";import"./SeenByLogButton-Dohy349y.js";import"./Divider-CDxcQ63L.js";import"./List-DBb_4W9B.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
