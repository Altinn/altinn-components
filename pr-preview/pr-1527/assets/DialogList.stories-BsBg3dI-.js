var S=Object.defineProperty;var s=(e,t)=>S(e,"name",{value:t,configurable:!0});import{a8 as n,c as u,ab as v}from"./iframe-DVBLGhVg.js";import{i as b}from"./inboxSearchResults-CmwRshSl.js";import{i}from"./inboxSection-BCH4ErYG.js";import{D as x}from"./DialogList-CHNI2_HQ.js";import{C as k}from"./ContextMenu-C1m9iGRo.js";import{M}from"./Modal-Bjgu6zHv.js";import{b as D,a as j}from"./ModalBody-BooX72m_.js";const B={title:"Inbox/DialogList",component:x,args:{...i}},a={args:{}},o={args:{title:"14 treff i innboks",description:n.jsxs("p",{children:["Begrens søket til"," ",n.jsx(u,{variant:"tinted",size:"mini",children:"Innboks"})," ",n.jsx(u,{variant:"tinted",size:"mini",children:"Arkiv"})," eller ",n.jsx(u,{variant:"tinted",size:"mini",children:"Papirkurv"})]}),items:b.items,groups:{}}},c={args:{description:n.jsx("p",{children:"Her finner du dialoger du har valgt å arkivere."}),items:i.items.filter(e=>e.archived).map(e=>({...e,groupId:"archived"}))}},d={args:{items:i.items.map(e=>({...e,as:"a",href:"#"}))}},m={args:{groups:void 0}},l={args:{items:i.items.slice(0,5).map((e,t)=>({...e,extendedStatusLabel:t%2===0?"Venter på svar":void 0}))}},r=s(()=>{const[e,t]=v.useState(!1),f=i.items.map(g=>{const h={id:g.id+"-contextmenu",onSelect:s(()=>t(!1),"onSelect"),items:[{id:"1",label:"Del",onClick:s(()=>t(!0),"onClick")}]};return{...g,controls:n.jsx(k,{...h})}});return n.jsxs(n.Fragment,{children:[n.jsx(x,{items:f}),n.jsxs(M,{"aria-label":"Del",padding:0,spacing:0,open:e,onClose:s(()=>t(!1),"onClose"),variant:"content",children:[n.jsx(D,{title:"Del",onClose:s(()=>t(!1),"onClose"),closeTitle:"Lukk"}),n.jsx(j,{children:n.jsx("p",{children:"Innhold i modal"})})]})]})},"WithContextMenu"),p={args:{items:i.items.slice(0,5).map(e=>({...e,loading:!0}))}};r.__docgenInfo={description:"",methods:[],displayName:"WithContextMenu"};const C=["GroupedByDate","SearchResults","Description","AsLink","Ungrouped","WithExtendedStatus","WithContextMenu","Loading"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: '14 treff i innboks',
    description: <p>
        Begrens søket til{' '}
        <Button variant="tinted" size="mini">
          Innboks
        </Button>{' '}
        <Button variant="tinted" size="mini">
          Arkiv
        </Button>
        {' eller '}
        <Button variant="tinted" size="mini">
          Papirkurv
        </Button>
      </p>,
    items: inboxSearchResults.items,
    groups: {}
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    description: <p>Her finner du dialoger du har valgt å arkivere.</p>,
    items: inboxSection.items.filter(item => item.archived).map(item => ({
      ...item,
      groupId: 'archived'
    }))
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: inboxSection.items.map(item => ({
      ...item,
      as: 'a',
      href: '#'
    }))
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    groups: undefined
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    items: inboxSection.items.slice(0, 5).map((item, index) => ({
      ...item,
      extendedStatusLabel: index % 2 === 0 ? 'Venter på svar' : undefined
    }))
  }
}`,...l.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  const [open, setOpen] = useState(false);
  const items = inboxSection.items.map(item => {
    const contextMenu: ContextMenuProps = {
      id: item.id + '-contextmenu',
      onSelect: () => setOpen(false),
      items: [{
        id: '1',
        label: 'Del',
        onClick: () => setOpen(true)
      }]
    };
    return {
      ...item,
      controls: <ContextMenu {...contextMenu} />
    };
  });
  return <>
      <DialogList items={items} />
      <Modal aria-label="Del" padding={0} spacing={0} open={open} onClose={() => setOpen(false)} variant="content">
        <ModalHeader title="Del" onClose={() => setOpen(false)} closeTitle="Lukk" />
        <ModalBody>
          <p>Innhold i modal</p>
        </ModalBody>
      </Modal>
    </>;
}`,...r.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: inboxSection.items.slice(0, 5).map(item => ({
      ...item,
      loading: true
    }))
  }
}`,...p.parameters?.docs?.source}}};const W=Object.freeze(Object.defineProperty({__proto__:null,AsLink:d,Description:c,GroupedByDate:a,Loading:p,SearchResults:o,Ungrouped:m,WithContextMenu:r,WithExtendedStatus:l,__namedExportsOrder:C,default:B},Symbol.toStringTag,{value:"Module"}));export{W as D,a as G};
