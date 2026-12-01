import{t}from"./transmissions-DUYZLwzh.js";import{T as a}from"./TransmissionList-u46tJ4TA.js";import"./iframe-CHrIw2La.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-tcTELB2d.js";import"./Badge-DszhADlS.js";import"./Tooltip-Csrn_JYi.js";import"./ListItem-CoCOt6Md.js";import"./Input-DxWRXSmX.js";import"./Avatar-OItirj4r.js";import"./AvatarGroup-C07UlIx1.js";import"./Heading-CQfghn16.js";import"./useHighlightedText-DRlhhBgP.js";import"./ChevronUp-D5u10vAr.js";import"./ChevronDown-LTyKGgxn.js";import"./ChevronRight-CR30_9Wu.js";import"./Section-SCYS785P.js";import"./Flex-D3C0HXvY.js";import"./Typography-BaLs3PTx.js";import"./AttachmentList-BcEefQwj.js";import"./File-poOGSxqk.js";import"./HiddenItems-Bh2vg_-A.js";import"./SeenByLog-C_xe2XAC.js";import"./SeenByLogItem-CudF4Cl0.js";import"./Byline-DOupVQPX.js";import"./SeenByLogButton-B4fBkBbL.js";import"./Divider-D84HXsoZ.js";import"./List-hL2xEqzk.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
