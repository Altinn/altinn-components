import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,n as r,on as i,r as a}from"./iframe-DOKdghws.js";import{n as o,t as s}from"./ContextMenu-BnzBtJ8e.js";import{n as c,t as l}from"./DialogList-DQ8v57sX.js";import{i as u,n as d,r as f,t as p}from"./ModalBody-818SoV6Q.js";import{n as m,t as h}from"./Modal-BWLUyiQC.js";import{n as g,t as _}from"./inboxSection-PitNhCcz.js";import{n as v,t as y}from"./inboxSearchResults-C5CtCiBx.js";var b=t({AsLink:()=>D,Description:()=>E,GroupedByDate:()=>w,Loading:()=>j,SearchResults:()=>T,Ungrouped:()=>O,WithContextMenu:()=>A,WithExtendedStatus:()=>k,__namedExportsOrder:()=>M,default:()=>C}),x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{x=n(),a(),o(),c(),m(),d(),u(),v(),g(),S=i(),C={title:`Inbox/DialogList`,component:l,args:{..._}},w={args:{}},T={args:{title:`14 treff i innboks`,description:(0,S.jsxs)(`p`,{children:[`Begrens søket til`,` `,(0,S.jsx)(r,{variant:`tinted`,size:`mini`,children:`Innboks`}),` `,(0,S.jsx)(r,{variant:`tinted`,size:`mini`,children:`Arkiv`}),` eller `,(0,S.jsx)(r,{variant:`tinted`,size:`mini`,children:`Papirkurv`})]}),items:y.items,groups:{}}},E={args:{description:(0,S.jsx)(`p`,{children:`Her finner du dialoger du har valgt å arkivere.`}),items:_.items.filter(e=>e.archived).map(e=>({...e,groupId:`archived`}))}},D={args:{items:_.items.map(e=>({...e,as:`a`,href:`#`}))}},O={args:{groups:void 0}},k={args:{items:_.items.slice(0,5).map((e,t)=>({...e,extendedStatusLabel:t%2==0?`Venter på svar`:void 0}))}},A=()=>{let[e,t]=(0,x.useState)(!1),n=_.items.map(e=>{let n={id:e.id+`-contextmenu`,onSelect:()=>t(!1),items:[{id:`1`,label:`Del`,onClick:()=>t(!0)}]};return{...e,controls:(0,S.jsx)(s,{...n})}});return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(l,{items:n}),(0,S.jsxs)(h,{"aria-label":`Del`,padding:0,spacing:0,open:e,onClose:()=>t(!1),variant:`content`,children:[(0,S.jsx)(f,{title:`Del`,onClose:()=>t(!1),closeTitle:`Lukk`}),(0,S.jsx)(p,{children:(0,S.jsx)(`p`,{children:`Innhold i modal`})})]})]})},j={args:{items:_.items.slice(0,5).map(e=>({...e,loading:!0}))}},A.__docgenInfo={description:``,methods:[],displayName:`WithContextMenu`},M=[`GroupedByDate`,`SearchResults`,`Description`,`AsLink`,`Ungrouped`,`WithExtendedStatus`,`WithContextMenu`,`Loading`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    description: <p>Her finner du dialoger du har valgt å arkivere.</p>,
    items: inboxSection.items.filter(item => item.archived).map(item => ({
      ...item,
      groupId: 'archived'
    }))
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    items: inboxSection.items.map(item => ({
      ...item,
      as: 'a',
      href: '#'
    }))
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    groups: undefined
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    items: inboxSection.items.slice(0, 5).map((item, index) => ({
      ...item,
      extendedStatusLabel: index % 2 === 0 ? 'Venter på svar' : undefined
    }))
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => {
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
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    items: inboxSection.items.slice(0, 5).map(item => ({
      ...item,
      loading: true
    }))
  }
}`,...j.parameters?.docs?.source}}}})))()}export{w as n,N as r,b as t};