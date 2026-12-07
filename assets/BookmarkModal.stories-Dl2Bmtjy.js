var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-B6iwKedt.js";import{B as p}from"./BookmarkModal-CPgsCw3h.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-ZcI-Xae2.js";import"./ModalBody-DY09ZBl_.js";import"./Section-DoMk1D1b.js";import"./Flex-y3-eMD-G.js";import"./Avatar-5ivDjl-K.js";import"./AvatarGroup-dqyCW4BS.js";import"./Heading-BebmQBgg.js";import"./useHighlightedText-BHdvJxgd.js";import"./ButtonGroup-n7dNRCUp.js";import"./ButtonLabel-XeVB0QTT.js";import"./MagnifyingGlass-BIlR2xci.js";import"./QueryLabel-Cz8rccqD.js";import"./Plus-CoTz8FZC.js";import"./TextField-p8KrgaDJ.js";import"./FieldBase-DMZKi0Lq.js";import"./Typography-BHUkz2b-.js";import"./Field-DfoZn5zL.js";import"./Label-CqCTJGli.js";import"./Input-bLCZsqVX.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
