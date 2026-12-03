var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-D0AVSsIM.js";import{B as p}from"./BookmarkModal-JA6QJjpx.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-BX4wUlgq.js";import"./ModalBody-BR5nPH8C.js";import"./Section-B_Hrbem9.js";import"./Flex-UNZ9vlnh.js";import"./Avatar-BrHKixfg.js";import"./AvatarGroup-DBXe_5a3.js";import"./Heading-DzNY6hRR.js";import"./useHighlightedText-S41AchPC.js";import"./ButtonGroup-CmuOQBqc.js";import"./ButtonLabel-C8A0haf0.js";import"./MagnifyingGlass-CPc5kIN1.js";import"./QueryLabel-BmAfWQEO.js";import"./Plus-DhMS5JCw.js";import"./TextField-d0zszkAk.js";import"./FieldBase-DYdly_pT.js";import"./Typography-Bg4MfwXH.js";import"./Field-CDKd5Nzp.js";import"./Label-BBv5ubHY.js";import"./Input-CYXNDAge.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
