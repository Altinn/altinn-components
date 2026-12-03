import{t}from"./transmissions-CTEuosAN.js";import{T as a}from"./TransmissionList-BeQ5kH01.js";import"./iframe-CS2a31VR.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-B6kFNe8i.js";import"./Badge-CB_RsKFM.js";import"./Tooltip-D78uT3uj.js";import"./ListItem-DKBMoHpe.js";import"./Input-Dn9WGicS.js";import"./Avatar-B7YTRPQT.js";import"./AvatarGroup-CtVgCRr4.js";import"./Heading-1pDV3dSx.js";import"./useHighlightedText-r3TdoBh6.js";import"./ChevronUp-BN3PlSJL.js";import"./ChevronDown-O2uTkpgu.js";import"./ChevronRight-QIAe1ayV.js";import"./Section-BVrInjem.js";import"./Flex-ujql-u-R.js";import"./Typography-BLsyzTEk.js";import"./AttachmentList-B2qIZ3Ep.js";import"./File-CPoYG9To.js";import"./HiddenItems-f2jVs-N9.js";import"./SeenByLog-B-R2EOMZ.js";import"./SeenByLogItem-Bgzpb1OQ.js";import"./Byline-BaN6Xc4e.js";import"./SeenByLogButton-3tGP75O8.js";import"./Divider-DU7htK3R.js";import"./List-uaelsIWs.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
