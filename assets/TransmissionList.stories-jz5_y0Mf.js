import{t}from"./transmissions-5qDH-FRp.js";import{T as a}from"./TransmissionList-BePwGR20.js";import"./iframe-BzTadBdq.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-6FSEcU6F.js";import"./Badge-CcmRIB2k.js";import"./Tooltip-BZdShAYi.js";import"./ListItem-DGj-aRfy.js";import"./Input-BEaeByHB.js";import"./Avatar-B1bjREnU.js";import"./AvatarGroup-Cvx3p0Il.js";import"./Heading-BITdvUGz.js";import"./useHighlightedText-BLLPlp4i.js";import"./ChevronUp--cSDqQKb.js";import"./ChevronDown-CQTTc4jo.js";import"./ChevronRight-CX1ZbGgp.js";import"./Section-DakZot5m.js";import"./Flex-B7J249iH.js";import"./Typography-BuGsEQwU.js";import"./AttachmentList-Dqopsod6.js";import"./File-qA_mULa2.js";import"./HiddenItems-CbVhiS75.js";import"./SeenByLog-CM7En9Ao.js";import"./SeenByLogItem-BA31ebZq.js";import"./Byline-e8EKdB-x.js";import"./SeenByLogButton-BNTavJaK.js";import"./Divider-LPjfaQIm.js";import"./List-C4ikZKuj.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
