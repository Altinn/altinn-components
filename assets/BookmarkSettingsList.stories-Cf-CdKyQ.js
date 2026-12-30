import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{on as t}from"./iframe-DOKdghws.js";import{i as n,n as r,r as i,t as a}from"./useBookmarks-jFfi8_S4.js";import{n as o,t as s}from"./BookmarkModal-BO6IOgOP.js";import{n as c,t as l}from"./Layout-DPJ_nd9F.js";var u,d,f,p,m;function h(){return(h=e((()=>{o(),n(),c(),a(),u=t(),d={component:i,title:`Bookmarks/BookmarkSettingsList`,parameters:{layout:`fullscreen`},decorators:[(e,{args:t})=>(0,u.jsx)(`div`,{style:{backgroundColor:`var(--ds-color-background-tinted)`,padding:`.5em`},children:(0,u.jsx)(l,{children:(0,u.jsx)(e,{...t})})})],args:{}},f=()=>{let{expandedId:e,onClose:t,items:n}=r({grouped:!1}),a=e&&n.find(t=>t.id===e);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{items:n}),e&&(0,u.jsx)(s,{...a,title:`Rediger søk`,open:e!==``,onClose:t,buttons:[{label:`Lagre`,onClick:()=>t()},{label:`Slett`,variant:`outline`,onClick:()=>t()}]})]})},p=()=>{let{expandedId:e,onClose:t,items:n}=r({grouped:!0}),a=e&&n.find(t=>t.id===e);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{items:n,groups:{1:{title:`Med tittel`},2:{title:`Uten tittel`}}}),e&&(0,u.jsx)(s,{...a,title:`Rediger søk`,open:e!==``,onClose:t,buttons:[{label:`Lagre`,onClick:()=>t()},{label:`Slett`,variant:`outline`,onClick:()=>t()}]})]})},f.__docgenInfo={description:``,methods:[],displayName:`BookmarksList`},p.__docgenInfo={description:``,methods:[],displayName:`GroupedBookmarksList`},m=[`BookmarksList`,`GroupedBookmarksList`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => {
  const {
    expandedId,
    onClose,
    items
  } = useBookmarks({
    grouped: false
  });
  const modalProps = expandedId && items.find(item => item.id === expandedId);
  return <>
      <BookmarkSettingsList items={items} />
      {expandedId && <BookmarkModal {...modalProps} title="Rediger søk" open={expandedId !== ''} onClose={onClose} buttons={[{
      label: 'Lagre',
      onClick: () => onClose()
    }, {
      label: 'Slett',
      variant: 'outline',
      onClick: () => onClose()
    }]} />}
    </>;
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const {
    expandedId,
    onClose,
    items
  } = useBookmarks({
    grouped: true
  });
  const modalProps = expandedId && items.find(item => item.id === expandedId);
  const groups = {
    '1': {
      title: 'Med tittel'
    },
    '2': {
      title: 'Uten tittel'
    }
  };
  return <>
      <BookmarkSettingsList items={items} groups={groups} />
      {expandedId && <BookmarkModal {...modalProps} title="Rediger søk" open={expandedId !== ''} onClose={onClose} buttons={[{
      label: 'Lagre',
      onClick: () => onClose()
    }, {
      label: 'Slett',
      variant: 'outline',
      onClick: () => onClose()
    }]} />}
    </>;
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as BookmarksList,p as GroupedBookmarksList,m as __namedExportsOrder,d as default};