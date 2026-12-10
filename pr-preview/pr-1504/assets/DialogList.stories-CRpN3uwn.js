var h=Object.defineProperty;var s=(e,t)=>h(e,"name",{value:t,configurable:!0});import{a7 as n,c as u,aa as v}from"./iframe-CkqiMQsv.js";import{i as b}from"./inboxSearchResults-DLIWBk7O.js";import{i as r}from"./inboxSection-jcWf7_wB.js";import{D as x}from"./DialogList-9i51s_YW.js";import{C as k}from"./ContextMenu-XUPKUaaO.js";import{M}from"./Modal-b7JVZWDj.js";import{b as D,a as j}from"./ModalBody-wOoKBJui.js";const B={title:"Inbox/DialogList",component:x,args:{...r}},a={args:{}},i={args:{title:"14 treff i innboks",description:n.jsxs("p",{children:["Begrens søket til"," ",n.jsx(u,{variant:"tinted",size:"mini",children:"Innboks"})," ",n.jsx(u,{variant:"tinted",size:"mini",children:"Arkiv"})," eller ",n.jsx(u,{variant:"tinted",size:"mini",children:"Papirkurv"})]}),items:b.items,groups:{}}},o={args:{description:n.jsx("p",{children:"Her finner du dialoger du har valgt å arkivere."}),items:r.items.filter(e=>e.archived).map(e=>({...e,groupId:"archived"}))}},c={args:{items:r.items.map(e=>({...e,as:"a",href:"#"}))}},m={args:{groups:void 0}},d={args:{items:r.items.slice(0,5).map((e,t)=>({...e,extendedStatusLabel:t%2===0?"Venter på svar":void 0}))}},l=s(()=>{const[e,t]=v.useState(!1),f=r.items.map(g=>{const S={id:g.id+"-contextmenu",onSelect:s(()=>t(!1),"onSelect"),items:[{id:"1",label:"Del",onClick:s(()=>t(!0),"onClick")}]};return{...g,controls:n.jsx(k,{...S})}});return n.jsxs(n.Fragment,{children:[n.jsx(x,{items:f}),n.jsxs(M,{"aria-label":"Del",padding:0,spacing:0,open:e,onClose:s(()=>t(!1),"onClose"),variant:"content",children:[n.jsx(D,{title:"Del",onClose:s(()=>t(!1),"onClose"),closeTitle:"Lukk"}),n.jsx(j,{children:n.jsx("p",{children:"Innhold i modal"})})]})]})},"WithContextMenu"),p={args:{items:r.items.slice(0,5).map(e=>({...e,loading:!0}))}},C=["GroupedByDate","SearchResults","Description","AsLink","Ungrouped","WithExtendedStatus","WithContextMenu","Loading"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    description: <p>Her finner du dialoger du har valgt å arkivere.</p>,
    items: inboxSection.items.filter(item => item.archived).map(item => ({
      ...item,
      groupId: 'archived'
    }))
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    items: inboxSection.items.map(item => ({
      ...item,
      as: 'a',
      href: '#'
    }))
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    groups: undefined
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: inboxSection.items.slice(0, 5).map((item, index) => ({
      ...item,
      extendedStatusLabel: index % 2 === 0 ? 'Venter på svar' : undefined
    }))
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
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
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: inboxSection.items.slice(0, 5).map(item => ({
      ...item,
      loading: true
    }))
  }
}`,...p.parameters?.docs?.source}}};const A=Object.freeze(Object.defineProperty({__proto__:null,AsLink:c,Description:o,GroupedByDate:a,Loading:p,SearchResults:i,Ungrouped:m,WithContextMenu:l,WithExtendedStatus:d,__namedExportsOrder:C,default:B},Symbol.toStringTag,{value:"Module"}));export{A as D,a as G};
