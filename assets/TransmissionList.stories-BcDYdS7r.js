import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./TransmissionList-BBeVz1BR.js";import{n as r,t as i}from"./transmissions-BdK9y6Gn.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{t(),i(),a={title:`Inbox/TransmissionList`,component:n,parameters:{},args:{items:r}},o={args:{}},s={args:{items:r.filter(e=>e?.type?.value===`submission`)}},c={args:{items:r.filter(e=>e?.type?.value!==`submission`)}},l={args:{items:[...r.slice(0,1),{id:`hidden`,byline:`4. oktober 2026 kl. 08.17`,hiddenLabel:`Forsendelse du ikke har tilgang til å se.`}]}},u=[`Default`,`Outgoing`,`Incoming`,`WithHiddenTransmission`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    items: transmissions.filter(item => item?.type?.value === 'submission') as TransmissionListProps['items']
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    items: transmissions.filter(item => item?.type?.value !== 'submission') as TransmissionListProps['items']
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    items: [...(transmissions.slice(0, 1) as TransmissionListProps['items']), {
      id: 'hidden',
      byline: '4. oktober 2026 kl. 08.17',
      hiddenLabel: 'Forsendelse du ikke har tilgang til å se.'
    }]
  }
}`,...l.parameters?.docs?.source},description:{story:"A transmission the user isn't allowed to see. It keeps its date, but shows only `hiddenLabel` and can't be expanded.",...l.parameters?.docs?.description}}}})))()}d();export{o as Default,c as Incoming,s as Outgoing,l as WithHiddenTransmission,u as __namedExportsOrder,a as default};