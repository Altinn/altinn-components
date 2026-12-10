var c=Object.defineProperty;var t=(s,l)=>c(s,"name",{value:l,configurable:!0});import{ab as u,a8 as e,c as g}from"./iframe-CKI-OX2s.js";import{s as b}from"./skatt-Eb53q4vT.js";import{S as d}from"./SeenByLog-Cpek_daQ.js";import{M as y,b as k,a as f}from"./ModalBody-z-FrfCKW.js";import{L as h}from"./List-DgE6kOCh.js";import{T as B}from"./Transmission-BhXBAQdE.js";import"./preload-helper-Cc2_yIPf.js";import"./SeenByLogItem-CkeJIeMU.js";import"./Flex-BiYkMix8.js";import"./Byline-Dgqj5RK9.js";import"./AvatarGroup-BVfQcsJT.js";import"./Avatar-BqTjEelF.js";import"./Badge-DbM_nK8I.js";import"./Tooltip-D1UOAZhd.js";import"./Section-D9xhBcz7.js";import"./SeenByLogButton-BG2tFT68.js";import"./Divider-Dj5rinyp.js";import"./Heading-V6MiKGZq.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./ListItem-CcHm8xt6.js";import"./Input-DHbXH0x7.js";import"./ChevronUp-CC7IMpU8.js";import"./ChevronDown-_d1l42R-.js";import"./ChevronRight-DVH7aVaa.js";import"./Typography-DRzNNwHe.js";import"./AttachmentList-C4hlo2mI.js";import"./File-C6rAtQ_1.js";import"./HiddenItems-Drn-2jut.js";const X={title:"Inbox/Dialog/SeenByLog",component:d,tags:["autodocs"],parameters:{},args:{title:"Sett av deg+4",endUserLabel:"Deg",items:[{id:"5",type:"person",name:"Joachim Soltvedt",seenAt:"2025-05-17 08:15",seenAtLabel:"17. mai kl 08.15"},{id:"4",type:"person",name:"Freyr Alexandersson",seenAt:"2025-04-15 12:25",seenAtLabel:"16. april kl 12.25"},{id:"3",type:"person",name:"Aune Heggebø",seenAt:"2025-04-15 11:22",seenAtLabel:"15. april kl 11.22"},{id:"8",type:"system",name:"Regnskap AS",seenAt:"2025-04-11 11:22",seenAtLabel:"15. april kl 11.22"},{id:"2",type:"person",name:"Mathias Dyngeland",isEndUser:!0,seenAt:"2025-02-03 08:45",seenAtLabel:"6. januar kl 08.45"},{id:"1",type:"person",name:"Felix Horn Myhre",seenAt:"2025-01-01 08:30",seenAtLabel:"1. januar kl 08.30"}]}},n={},r={args:{collapsible:!0}},o={args:{title:void 0}},a=t(s=>{const[l,p]=u.useState(!0),m=t(()=>{p(!1)},"onClose");return e.jsxs(e.Fragment,{children:[e.jsx(g,{onClick:t(()=>p(!0),"onClick"),children:"Open Modal"}),e.jsxs(y,{"aria-label":"Hvem har sett dialogen?",open:l,onClose:m,variant:"content",children:[e.jsx(k,{title:"Hvem har sett dialogen?",onClose:m}),e.jsx(f,{children:e.jsx(d,{items:s.items,size:"md"})})]})]})},"SeenByLogModal"),i=t(s=>e.jsx(h,{children:e.jsx(B,{id:"1",seenByLog:{...s,collapsible:!0},sender:b,title:"Forsendelsen er godkjent.",type:{value:"acceptance",label:"Godkjent"},attachments:{items:[{href:"#",label:"Dokument 1.pdf"},{href:"#",label:"Dokument 2.pdf"}]},children:e.jsx("p",{children:"Forsendelsen din er godkjent."})})}),"TransmissionSeenBy"),Y=["Default","Collapsible","NoTitle","SeenByLogModal","TransmissionSeenBy"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: true
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(args: SeenByLogProps) => {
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
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: SeenByLogProps) => {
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
}`,...i.parameters?.docs?.source}}};export{r as Collapsible,n as Default,o as NoTitle,a as SeenByLogModal,i as TransmissionSeenBy,Y as __namedExportsOrder,X as default};
