import{t}from"./transmissions-OAQwgjgO.js";import{T as a}from"./TransmissionList-D9gGWaOw.js";import"./iframe-BhAxpwwN.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BN2BrL2_.js";import"./Badge-fCjihXpC.js";import"./Tooltip-DrQTouNH.js";import"./ListItem-CWMT1otA.js";import"./Input-DTP9R3Ef.js";import"./Avatar-D1tediEs.js";import"./AvatarGroup-zgDfX9Aa.js";import"./Heading-DBYMcYob.js";import"./useHighlightedText-xGC5TId5.js";import"./ChevronUp-DFsfhgtd.js";import"./ChevronDown-B6bH2viv.js";import"./ChevronRight-BvjCdpjH.js";import"./Section-Dm7XHRzb.js";import"./Flex-ygVVEuiF.js";import"./Typography-Dxw402H9.js";import"./AttachmentList-C0_QPqpX.js";import"./File-Cvz135Rm.js";import"./HiddenItems-vw6JQQzq.js";import"./SeenByLog-CM3lsRqV.js";import"./SeenByLogItem-B-mbKBAj.js";import"./Byline-D7wcAC5r.js";import"./SeenByLogButton-ByyF51V7.js";import"./Divider-DFoHheVK.js";import"./List-CX5_NyLG.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
