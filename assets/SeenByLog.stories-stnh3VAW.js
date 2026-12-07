var c=Object.defineProperty;var t=(s,l)=>c(s,"name",{value:l,configurable:!0});import{aa as u,a7 as e,c as g}from"./iframe-BNOeOh78.js";import{s as y}from"./skatt-Eb53q4vT.js";import{S as d}from"./SeenByLog-Cv7oxfn9.js";import{M as b,b as k,a as f}from"./ModalBody-D3JsUT3Y.js";import{L as h}from"./List-Cw-tbkcl.js";import{T as B}from"./Transmission-CtmC7mZc.js";import"./preload-helper-Cc2_yIPf.js";import"./SeenByLogItem-CZGnlLXB.js";import"./Flex-CL8_e7DT.js";import"./Byline-C4Ce4C72.js";import"./AvatarGroup-DNmjudL0.js";import"./Avatar-BPO6N3F-.js";import"./Badge-hfPD6Vnd.js";import"./Tooltip-BlAwg2U9.js";import"./Section-CbSifW_U.js";import"./SeenByLogButton-BW8UBpXb.js";import"./Divider-BQiprCxT.js";import"./Heading-BErIlZmX.js";import"./useHighlightedText-CsaUQIH0.js";import"./ListItem-DgO7G_hM.js";import"./Input-CSo2fHRf.js";import"./ChevronUp-CtUsy1Od.js";import"./ChevronDown-zL1wx2Nt.js";import"./ChevronRight-BCM_Z1ra.js";import"./Typography-BLs5c8nR.js";import"./AttachmentList-BNbwFgct.js";import"./File-HGNcr04E.js";import"./HiddenItems-CcD0cyr5.js";const X={title:"Inbox/Dialog/SeenByLog",component:d,tags:["autodocs"],parameters:{},args:{title:"Sett av deg+4",endUserLabel:"Deg",items:[{id:"5",type:"person",name:"Joachim Soltvedt",seenAt:"2025-05-17 08:15",seenAtLabel:"17. mai kl 08.15"},{id:"4",type:"person",name:"Freyr Alexandersson",seenAt:"2025-04-15 12:25",seenAtLabel:"16. april kl 12.25"},{id:"3",type:"person",name:"Aune Heggebø",seenAt:"2025-04-15 11:22",seenAtLabel:"15. april kl 11.22"},{id:"8",type:"system",name:"Regnskap AS",seenAt:"2025-04-11 11:22",seenAtLabel:"15. april kl 11.22"},{id:"2",type:"person",name:"Mathias Dyngeland",isEndUser:!0,seenAt:"2025-02-03 08:45",seenAtLabel:"6. januar kl 08.45"},{id:"1",type:"person",name:"Felix Horn Myhre",seenAt:"2025-01-01 08:30",seenAtLabel:"1. januar kl 08.30"}]}},n={},r={args:{collapsible:!0}},o={args:{title:void 0}},a=t(s=>{const[l,p]=u.useState(!0),m=t(()=>{p(!1)},"onClose");return e.jsxs(e.Fragment,{children:[e.jsx(g,{onClick:t(()=>p(!0),"onClick"),children:"Open Modal"}),e.jsxs(b,{"aria-label":"Hvem har sett dialogen?",open:l,onClose:m,variant:"content",children:[e.jsx(k,{title:"Hvem har sett dialogen?",onClose:m}),e.jsx(f,{children:e.jsx(d,{items:s.items,size:"md"})})]})]})},"SeenByLogModal"),i=t(s=>e.jsx(h,{children:e.jsx(B,{id:"1",seenByLog:{...s,collapsible:!0},sender:y,title:"Forsendelsen er godkjent.",type:{value:"acceptance",label:"Godkjent"},attachments:{items:[{href:"#",label:"Dokument 1.pdf"},{href:"#",label:"Dokument 2.pdf"}]},children:e.jsx("p",{children:"Forsendelsen din er godkjent."})})}),"TransmissionSeenBy"),Y=["Default","Collapsible","NoTitle","SeenByLogModal","TransmissionSeenBy"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
