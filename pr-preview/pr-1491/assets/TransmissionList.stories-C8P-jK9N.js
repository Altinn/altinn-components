import{t}from"./transmissions-ag5Xnrb0.js";import{T as a}from"./TransmissionList-bHPqGmKw.js";import"./iframe-DihyAqWX.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-amQvvQDG.js";import"./Badge-yIh9SUDr.js";import"./Tooltip-Dkc2oL6s.js";import"./ListItem-CMUTOXGd.js";import"./Input-C91v5KXB.js";import"./Avatar-DB9DNQAt.js";import"./AvatarGroup-DckDfP1g.js";import"./Heading-D_1Tn1SN.js";import"./useHighlightedText-DID1XEzP.js";import"./ChevronUp-DgeEv4nK.js";import"./ChevronDown-D7xqfhqs.js";import"./ChevronRight-CiG2nsUe.js";import"./Section-CUivDdgJ.js";import"./Flex-Wj_cjTuc.js";import"./Typography-Bk23k_1J.js";import"./AttachmentList-DScxf1h6.js";import"./File-CnDN8Mtb.js";import"./HiddenItems-BZOYEgCa.js";import"./SeenByLog-CFbA512_.js";import"./SeenByLogItem-Dzls21eQ.js";import"./Byline-DezuTL9t.js";import"./SeenByLogButton-DUHixVD9.js";import"./Divider-Dqbm5EvE.js";import"./List-BBmigJbf.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
