import{t}from"./transmissions-BmdJyJ-W.js";import{T as a}from"./TransmissionList-CkwCpjb2.js";import"./iframe-B8utoYo0.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-CFR-SK8h.js";import"./Badge-BsyWH5lJ.js";import"./Tooltip-CJoiVD-_.js";import"./ListItem-9qd1skCg.js";import"./Input-B6uTckM8.js";import"./Avatar-DXqPgzWI.js";import"./AvatarGroup-aK2KD3X_.js";import"./Heading-Divs6mXS.js";import"./useHighlightedText-fDxSU65G.js";import"./ChevronUp-C5pPCkgu.js";import"./ChevronDown-CRfMudYP.js";import"./ChevronRight-ByVeCvUn.js";import"./Section-CbEUrWVH.js";import"./Flex-BmmdMY4O.js";import"./Typography-BxPbgolM.js";import"./AttachmentList-Ckiu1YCr.js";import"./File-Bslkh8hw.js";import"./HiddenItems-DOW1Hyai.js";import"./SeenByLog-CtZBxg9u.js";import"./SeenByLogItem-DAzeIZNU.js";import"./Byline-J3WtxCmX.js";import"./SeenByLogButton-D-wMBx7g.js";import"./Divider-D64z6BlQ.js";import"./List-Lz65Ytea.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
