var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{ab as i,a8 as o,c}from"./iframe-CKI-OX2s.js";import{B as p}from"./BookmarkModal-BYPDS4K1.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-D03P24QK.js";import"./ModalBody-z-FrfCKW.js";import"./Section-D9xhBcz7.js";import"./Flex-BiYkMix8.js";import"./Avatar-BqTjEelF.js";import"./AvatarGroup-BVfQcsJT.js";import"./Heading-V6MiKGZq.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./ButtonGroup-CdPSOuJj.js";import"./ButtonLabel-DTr-4Kyk.js";import"./MagnifyingGlass-CtIKN9j2.js";import"./QueryLabel-DmyamIzw.js";import"./Plus-_j5cjys7.js";import"./TextField-BFg8EaeS.js";import"./FieldBase-DyV6g92Z.js";import"./Typography-DRzNNwHe.js";import"./Field-CAtpJ6Dd.js";import"./Label-BjuzHmaO.js";import"./Input-DHbXH0x7.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
