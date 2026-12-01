import{t}from"./transmissions-CZ-X_mwu.js";import{T as a}from"./TransmissionList-Bwjc5vwj.js";import"./iframe-CiHmYoI-.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-BJvvcxFm.js";import"./Badge-CQtLM7vh.js";import"./Tooltip-DNmEeJbJ.js";import"./ListItem-BbPXnNtu.js";import"./Input-D0xCS8Lu.js";import"./Avatar-KhiG13CX.js";import"./AvatarGroup-eSCLu2zl.js";import"./Heading-DYRub36O.js";import"./useHighlightedText-4vWhVa8Z.js";import"./ChevronUp-Bx6SDRh9.js";import"./ChevronDown-GMPSc6id.js";import"./ChevronRight-DWDNQwlq.js";import"./Section-CEvb4eO7.js";import"./Flex-VrON0342.js";import"./Typography-BTKmjXku.js";import"./AttachmentList-BDpwXRtf.js";import"./File-DXHJHFAa.js";import"./HiddenItems-FTC9vJ5A.js";import"./SeenByLog-DVAnmXIy.js";import"./SeenByLogItem-XGVehyct.js";import"./Byline-BoBRvJvB.js";import"./SeenByLogButton-DhHS96AD.js";import"./Divider-NSfvQJjX.js";import"./List-C2TmJ6oY.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
