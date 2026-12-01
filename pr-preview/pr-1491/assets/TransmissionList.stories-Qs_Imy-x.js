import{t}from"./transmissions-B8ah4kWH.js";import{T as a}from"./TransmissionList-W_HBi5XN.js";import"./iframe-gBb7SvVZ.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-C8Hqrb8N.js";import"./Badge-BD5MkZEJ.js";import"./Tooltip-DU6waSLX.js";import"./ListItem-CLh7hBL4.js";import"./Input-Bi6jbGKN.js";import"./Avatar-DVZOBGWt.js";import"./AvatarGroup-BcBZegHS.js";import"./Heading-CfeHhzT8.js";import"./useHighlightedText-DVjhMGgU.js";import"./ChevronUp-7sJYnfVX.js";import"./ChevronDown-QK6vfRyn.js";import"./ChevronRight-DBjTZtqt.js";import"./Section-3lGM3SJh.js";import"./Flex-KeFZ3m2G.js";import"./Typography-B6OxEua6.js";import"./AttachmentList-UTAodiMr.js";import"./File-C-8UKJMa.js";import"./HiddenItems-F-MEZ_NP.js";import"./SeenByLog-CpaPA_ey.js";import"./SeenByLogItem-BM6ru1vp.js";import"./Byline-cvLpJMvl.js";import"./SeenByLogButton-BNlgTxFX.js";import"./Divider-BScAF4lx.js";import"./List-DDd55V5c.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
