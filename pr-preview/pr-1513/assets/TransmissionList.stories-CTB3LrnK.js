import{t}from"./transmissions-DnuZ3e4o.js";import{T as a}from"./TransmissionList-Bj99_Puo.js";import"./iframe-DIxE6sJN.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-B8OjEFRN.js";import"./Badge-ZlMn5j51.js";import"./Tooltip-B3sX1IdE.js";import"./ListItem-CUeIWZuu.js";import"./Input-G8XgHgRJ.js";import"./Avatar-C4R2Z1OO.js";import"./AvatarGroup-BZNX09N3.js";import"./Heading-JPO-6hug.js";import"./useHighlightedText-CHerhJRE.js";import"./ChevronUp-4A_vqTBa.js";import"./ChevronDown-B0FZ88-g.js";import"./ChevronRight-qfI7vi8E.js";import"./Section-CgF5zl0I.js";import"./Flex-B6lWoUZd.js";import"./Typography-noJrwSoq.js";import"./AttachmentList-D0p2bR34.js";import"./File-SZjKAN7i.js";import"./HiddenItems-DLUDegJj.js";import"./SeenByLog-C01xWnPc.js";import"./SeenByLogItem-WZ0GHTYK.js";import"./Byline-BZsRgZ3f.js";import"./SeenByLogButton-BHE7PUC-.js";import"./Divider-nV0NoMLz.js";import"./List-BYjb05ar.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
