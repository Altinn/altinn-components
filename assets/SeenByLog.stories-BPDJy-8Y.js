var c=Object.defineProperty;var s=(n,l)=>c(n,"name",{value:l,configurable:!0});import{ab as u,a8 as e,c as g}from"./iframe-BTWir5IU.js";import{s as y}from"./skatt-Eb53q4vT.js";import{S as m}from"./SeenByLog-B6rxu4-c.js";import{M as b,b as f,a as B}from"./ModalBody-D8bV1IlC.js";import{L}from"./List-BvDoA6nC.js";import{T as h}from"./Transmission-Bcy9vDsF.js";import"./preload-helper-Cc2_yIPf.js";import"./SeenByLogItem-DvPncYFI.js";import"./Flex-BGE8J0yZ.js";import"./Byline-DGUEAqzh.js";import"./AvatarGroup-DwNjxdz3.js";import"./Avatar-DPg1SabW.js";import"./Badge-z0xijDXB.js";import"./Tooltip-iMNIGniE.js";import"./Section-JigtI2pL.js";import"./SeenByLogButton-fR3t1is3.js";import"./Divider-ChKmVCy5.js";import"./Heading-BYAitL4A.js";import"./useHighlightedText-Di8H32Nj.js";import"./ListItem-CFyw2Nip.js";import"./Input-BrzBtY8k.js";import"./ChevronUp-DHcNaLQA.js";import"./ChevronDown-DnhCE_5V.js";import"./ChevronRight-BTJafNW-.js";import"./Typography-D5YFZi7K.js";import"./AttachmentList-CRBz0EC2.js";import"./File-jE66Iq9Z.js";import"./HiddenItems-D7KD49eq.js";const X={title:"Inbox/Dialog/SeenByLog",component:m,tags:["autodocs"],parameters:{},args:{title:"Sett av deg+4",endUserLabel:"Deg",items:[{id:"5",type:"person",name:"Joachim Soltvedt",seenAt:"2025-05-17 08:15",seenAtLabel:"17. mai kl 08.15"},{id:"4",type:"person",name:"Freyr Alexandersson",seenAt:"2025-04-15 12:25",seenAtLabel:"16. april kl 12.25"},{id:"3",type:"person",name:"Aune Heggebø",seenAt:"2025-04-15 11:22",seenAtLabel:"15. april kl 11.22"},{id:"8",type:"system",name:"Regnskap AS",seenAt:"2025-04-11 11:22",seenAtLabel:"15. april kl 11.22"},{id:"2",type:"person",name:"Mathias Dyngeland",isEndUser:!0,seenAt:"2025-02-03 08:45",seenAtLabel:"6. januar kl 08.45"},{id:"1",type:"person",name:"Felix Horn Myhre",seenAt:"2025-01-01 08:30",seenAtLabel:"1. januar kl 08.30"}]}},a={},o={args:{collapsible:!0}},i={args:{title:void 0}},r=s(n=>{const[l,d]=u.useState(!0),p=s(()=>{d(!1)},"onClose");return e.jsxs(e.Fragment,{children:[e.jsx(g,{onClick:s(()=>d(!0),"onClick"),children:"Open Modal"}),e.jsxs(b,{"aria-label":"Hvem har sett dialogen?",open:l,onClose:p,variant:"content",children:[e.jsx(f,{title:"Hvem har sett dialogen?",onClose:p}),e.jsx(B,{children:e.jsx(m,{items:n.items,size:"md"})})]})]})},"SeenByLogModal"),t=s(n=>e.jsx(L,{children:e.jsx(h,{id:"1",seenByLog:{...n,collapsible:!0},sender:y,title:"Forsendelsen er godkjent.",type:{value:"acceptance",label:"Godkjent"},attachments:{items:[{href:"#",label:"Dokument 1.pdf"},{href:"#",label:"Dokument 2.pdf"}]},children:e.jsx("p",{children:"Forsendelsen din er godkjent."})})}),"TransmissionSeenBy");r.__docgenInfo={description:"",methods:[],displayName:"SeenByLogModal",props:{title:{required:!1,tsType:{name:"string"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:""},items:{required:!0,tsType:{name:"Array",elements:[{name:"SeenByLogItemProps"}],raw:"SeenByLogItemProps[]"},description:""},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"}]},description:""},endUserLabel:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called when the seen-by trigger is clicked. Used by DialogBody to open a modal instead of expanding inline."}}};t.__docgenInfo={description:"",methods:[],displayName:"TransmissionSeenBy",props:{title:{required:!1,tsType:{name:"string"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:""},items:{required:!0,tsType:{name:"Array",elements:[{name:"SeenByLogItemProps"}],raw:"SeenByLogItemProps[]"},description:""},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"}]},description:""},endUserLabel:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called when the seen-by trigger is clicked. Used by DialogBody to open a modal instead of expanding inline."}}};const Y=["Default","Collapsible","NoTitle","SeenByLogModal","TransmissionSeenBy"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: true
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: SeenByLogProps) => {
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
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: SeenByLogProps) => {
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
}`,...t.parameters?.docs?.source}}};export{o as Collapsible,a as Default,i as NoTitle,r as SeenByLogModal,t as TransmissionSeenBy,Y as __namedExportsOrder,X as default};
