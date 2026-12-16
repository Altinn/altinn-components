import{t}from"./transmissions-r_VgPpO2.js";import{T as a}from"./TransmissionList-Com5WzC6.js";import"./iframe-C2Q_LPYE.js";import"./preload-helper-Cc2_yIPf.js";import"./Transmission-D_hGvonm.js";import"./Badge-Cf97-GMa.js";import"./Tooltip-CrV-juEC.js";import"./ListItem-z8Ku6Fwc.js";import"./Input-DSYzzJrp.js";import"./Avatar-BYZtQsms.js";import"./AvatarGroup-B1Ncu5np.js";import"./Heading-BDUMQEC5.js";import"./useHighlightedText-ByuTSiup.js";import"./ChevronUp-bzlUQkg2.js";import"./ChevronDown-rBlSH3ld.js";import"./ChevronRight-DYTi8OSu.js";import"./Section-DWpB2xV3.js";import"./Flex-Bza4r2_t.js";import"./Typography-DsqxghWf.js";import"./AttachmentList-DbvCyfou.js";import"./File-DCzJ0RLp.js";import"./HiddenItems-L2tRfGFu.js";import"./SeenByLog-CUXNG_et.js";import"./SeenByLogItem-DlEN0-by.js";import"./Byline-C282CqBb.js";import"./SeenByLogButton-MrVqsaMr.js";import"./Divider-Byp5nrDZ.js";import"./List-D3AqlrQs.js";const A={title:"Inbox/TransmissionList",component:a,parameters:{},args:{items:t}},r={args:{}},i={args:{items:t.filter(o=>o?.type?.value==="submission")}},e={args:{items:t.filter(o=>o?.type?.value!=="submission")}},s={args:{items:[...t.slice(0,1),{id:"hidden",byline:"4. oktober 2026 kl. 08.17",hiddenLabel:"Forsendelse du ikke har tilgang til å se."}]}},j=["Default","Outgoing","Incoming","WithHiddenTransmission"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
