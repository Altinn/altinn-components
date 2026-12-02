import{t}from"./transmissions-DfdEP0aU.js";import{T as a}from"./TransmissionList-DclbodiJ.js";import"./iframe-DLfOOWTo.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-B779pdAJ.js";import"./Badge-BwbemHH6.js";import"./Tooltip-CJyjWeyZ.js";import"./ListItem-NW1vAaNv.js";import"./Input-qvejBfuA.js";import"./Avatar-D9eLnEF_.js";import"./AvatarGroup-BsZkzLry.js";import"./Heading-bAQlfKwH.js";import"./useHighlightedText-D_NoUF1q.js";import"./ChevronUp-Diaf7QXs.js";import"./ChevronDown-CuygqXBG.js";import"./ChevronRight-DmWnGY6n.js";import"./Section-DwXamR-N.js";import"./Flex-BxVcQd-l.js";import"./Typography-GQNxs2Vn.js";import"./AttachmentList-mdSNZYrw.js";import"./File-Cg9mPph7.js";import"./HiddenItems-B-tLa5SV.js";import"./SeenByLog-ChTPmQyE.js";import"./SeenByLogItem-DxKgrfrU.js";import"./Byline-BdTcrZRI.js";import"./SeenByLogButton-Dmsfuguu.js";import"./Divider-DORX3BC8.js";import"./List-Bzj-EFgI.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
