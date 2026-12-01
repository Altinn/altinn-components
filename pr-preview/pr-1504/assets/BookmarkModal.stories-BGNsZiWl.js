var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-Dco0di1j.js";import{B as p}from"./BookmarkModal-C42ImIAH.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-BIgPr5HK.js";import"./ModalBody-B5lpp93Y.js";import"./Section-CAtzw-eF.js";import"./Flex--o8rF4Wy.js";import"./Avatar-BaAkznwy.js";import"./AvatarGroup-BNEp9dZs.js";import"./Heading-B4iGsUnd.js";import"./useHighlightedText-Dqx4j-wQ.js";import"./ButtonGroup-B8XGl0tX.js";import"./ButtonLabel-Cu-LgWsc.js";import"./MagnifyingGlass-CAQ62fkx.js";import"./QueryLabel-BWBq1XrN.js";import"./Plus-BupiRwJK.js";import"./TextField-xc5GYJRF.js";import"./FieldBase-D2mj6boJ.js";import"./Typography-DA2g1LY9.js";import"./Field-BOJQ2Tg0.js";import"./Label-BDdVlm45.js";import"./Input-zsGNk5_W.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
