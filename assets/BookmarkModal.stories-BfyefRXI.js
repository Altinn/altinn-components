var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-BzcUUwto.js";import{B as p}from"./BookmarkModal-mK6a4f-O.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-D6GOZ654.js";import"./ModalBody-CdAgIbNk.js";import"./Section-B6G-lkEd.js";import"./Flex-Bs_vm4Hn.js";import"./Avatar-UHxEqLrY.js";import"./AvatarGroup-BwF3AUIs.js";import"./Heading-CXyqxiQZ.js";import"./useHighlightedText-DwwRnJS3.js";import"./ButtonGroup-8FlY1Cwo.js";import"./ButtonLabel-DbO5vsVz.js";import"./MagnifyingGlass-C2GX0qeM.js";import"./QueryLabel-DSFit5CN.js";import"./Plus-_moDutbX.js";import"./TextField-DTXBPVYm.js";import"./FieldBase-CDTU3pkl.js";import"./Typography-BM0wOCHE.js";import"./Field-BCp0eTi1.js";import"./Label-yvSeZzgv.js";import"./Input-BHKhPwjq.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
