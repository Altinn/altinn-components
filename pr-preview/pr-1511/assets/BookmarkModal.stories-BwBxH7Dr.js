var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-DE3weNsq.js";import{B as p}from"./BookmarkModal-5nNECMDh.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-CMbV7YZa.js";import"./ModalBody-CG9KvqNG.js";import"./Section-BCqd4nPP.js";import"./Flex-CkyGYmDm.js";import"./Avatar-uDpqu9cc.js";import"./AvatarGroup-BuRR-Dp6.js";import"./Heading-zLtUPi2J.js";import"./useHighlightedText-qT0c7sgl.js";import"./ButtonGroup-BNIdqlLQ.js";import"./ButtonLabel-C78m1NGa.js";import"./MagnifyingGlass-C0zvfZgq.js";import"./QueryLabel-DTBjUtyI.js";import"./Plus-Dt2DUbQi.js";import"./TextField-Cqe8djv2.js";import"./FieldBase-DwH3rFVH.js";import"./Typography-BkwdneDT.js";import"./Field-C7uxgCv-.js";import"./Label-DXLgP04D.js";import"./Input-fUqQbCkm.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
