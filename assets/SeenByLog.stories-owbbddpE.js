import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,n as r,on as i,r as a}from"./iframe-DOKdghws.js";import{n as o,t as s}from"./SeenByLog-5EesST1b.js";import{n as c,t as l}from"./List-DkJtv32b.js";import{n as u,t as d}from"./Transmission-C-P07pUy.js";import{a as f,i as p,n as m,o as h,r as g,t as _}from"./ModalBody-818SoV6Q.js";import{n as v,t as y}from"./skatt-BhTTFCtO.js";var b=t({Collapsible:()=>T,Default:()=>w,NoTitle:()=>E,SeenByLogModal:()=>D,TransmissionSeenBy:()=>O,__namedExportsOrder:()=>k,default:()=>C}),x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{x=n(),a(),c(),h(),m(),p(),o(),u(),y(),S=i(),C={title:`Inbox/Dialog/SeenByLog`,component:s,tags:[`autodocs`],parameters:{},args:{title:`Sett av deg+4`,endUserLabel:`Deg`,items:[{id:`5`,type:`person`,name:`Joachim Soltvedt`,seenAt:`2025-05-17 08:15`,seenAtLabel:`17. mai kl 08.15`},{id:`4`,type:`person`,name:`Freyr Alexandersson`,seenAt:`2025-04-15 12:25`,seenAtLabel:`16. april kl 12.25`},{id:`3`,type:`person`,name:`Aune Heggebø`,seenAt:`2025-04-15 11:22`,seenAtLabel:`15. april kl 11.22`},{id:`8`,type:`system`,name:`Regnskap AS`,seenAt:`2025-04-11 11:22`,seenAtLabel:`15. april kl 11.22`},{id:`2`,type:`person`,name:`Mathias Dyngeland`,isEndUser:!0,seenAt:`2025-02-03 08:45`,seenAtLabel:`6. januar kl 08.45`},{id:`1`,type:`person`,name:`Felix Horn Myhre`,seenAt:`2025-01-01 08:30`,seenAtLabel:`1. januar kl 08.30`}]}},w={},T={args:{collapsible:!0}},E={args:{title:void 0}},D=e=>{let[t,n]=(0,x.useState)(!0),i=()=>{n(!1)};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(r,{onClick:()=>n(!0),children:`Open Modal`}),(0,S.jsxs)(f,{"aria-label":`Hvem har sett dialogen?`,open:t,onClose:i,variant:`content`,children:[(0,S.jsx)(g,{title:`Hvem har sett dialogen?`,onClose:i}),(0,S.jsx)(_,{children:(0,S.jsx)(s,{items:e.items,size:`md`})})]})]})},O=e=>(0,S.jsx)(l,{children:(0,S.jsx)(d,{id:`1`,seenByLog:{...e,collapsible:!0},sender:v,title:`Forsendelsen er godkjent.`,type:{value:`acceptance`,label:`Godkjent`},attachments:{items:[{href:`#`,label:`Dokument 1.pdf`},{href:`#`,label:`Dokument 2.pdf`}]},children:(0,S.jsx)(`p`,{children:`Forsendelsen din er godkjent.`})})}),D.__docgenInfo={description:``,methods:[],displayName:`SeenByLogModal`,props:{title:{required:!1,tsType:{name:`string`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``},items:{required:!0,tsType:{name:`Array`,elements:[{name:`SeenByLogItemProps`}],raw:`SeenByLogItemProps[]`},description:``},size:{required:!1,tsType:{name:`union`,raw:`'sm' | 'md'`,elements:[{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`}]},description:``},endUserLabel:{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called when the seen-by trigger is clicked. Used by DialogBody to open a modal instead of expanding inline.`}}},O.__docgenInfo={description:``,methods:[],displayName:`TransmissionSeenBy`,props:{title:{required:!1,tsType:{name:`string`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``},items:{required:!0,tsType:{name:`Array`,elements:[{name:`SeenByLogItemProps`}],raw:`SeenByLogItemProps[]`},description:``},size:{required:!1,tsType:{name:`union`,raw:`'sm' | 'md'`,elements:[{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`}]},description:``},endUserLabel:{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called when the seen-by trigger is clicked. Used by DialogBody to open a modal instead of expanding inline.`}}},k=[`Default`,`Collapsible`,`NoTitle`,`SeenByLogModal`,`TransmissionSeenBy`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: true
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`(args: SeenByLogProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onClose = () => {
    setOpen(false);
  };
  return <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <ModalBase aria-label="Hvem har sett dialogen?" open={open} onClose={onClose} variant="content">
        <ModalHeader title="Hvem har sett dialogen?" onClose={onClose} />
        <ModalBody>
          <SeenByLog items={args.items} size="md" />
        </ModalBody>
      </ModalBase>
    </>;
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`(args: SeenByLogProps) => {
  return <List>
      <Transmission id="1" seenByLog={{
      ...args,
      collapsible: true
    }} sender={skatt} title="Forsendelsen er godkjent." type={{
      value: 'acceptance',
      label: 'Godkjent'
    }} attachments={{
      items: [{
        href: '#',
        label: 'Dokument 1.pdf'
      }, {
        href: '#',
        label: 'Dokument 2.pdf'
      }]
    }}>
        <p>Forsendelsen din er godkjent.</p>
      </Transmission>
    </List>;
}`,...O.parameters?.docs?.source}}}})))()}export{b as n,A as r,T as t};