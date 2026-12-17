import{t}from"./transmissions-ClAitcXh.js";import{T as a}from"./TransmissionList-D3jN1npc.js";import"./iframe-CXSTY4GO.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-Byr3_Qko.js";import"./Badge-BUHgBHff.js";import"./Tooltip-jIhXyOsp.js";import"./ListItem-BU5wfQiz.js";import"./Input-D70xpeYy.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./Heading-J3v0ddBB.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./ChevronUp-DzEnaFut.js";import"./ChevronDown-D_S8fS_S.js";import"./ChevronRight-DNV60ifM.js";import"./Section-UjCOGCi1.js";import"./Flex-SE6cyl0R.js";import"./Typography-Domm4JoP.js";import"./AttachmentList-Df_Wb3nP.js";import"./File-Bc1NjmvF.js";import"./HiddenItems-B9QVZ5yI.js";import"./SeenByLog-D6N5O10f.js";import"./SeenByLogItem-BbX1ANDC.js";import"./Byline-CscJKl1N.js";import"./SeenByLogButton-C3Chkmy_.js";import"./Divider-BAKhjsoZ.js";import"./List-Df7xrbxq.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
