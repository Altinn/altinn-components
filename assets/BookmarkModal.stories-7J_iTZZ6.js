var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{ab as i,a8 as o,c}from"./iframe-4-R9Uchc.js";import{B as p}from"./BookmarkModal-D-foev_D.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-O21-ZMK8.js";import"./ModalBody-Bdgw6skE.js";import"./Section-BOM3xlIu.js";import"./Flex-DGtox-id.js";import"./Avatar-DTc2m-L-.js";import"./AvatarGroup-CSIX7Hq2.js";import"./Heading-2J_OT7ek.js";import"./useHighlightedText-Dubxt6b6.js";import"./ButtonGroup-DnWr-CVx.js";import"./ButtonLabel-BB_wa9pr.js";import"./MagnifyingGlass-sJL0GpTE.js";import"./QueryLabel-ZLeMip9C.js";import"./Plus-DJEN562l.js";import"./TextField-DchHRa-I.js";import"./FieldBase-EoyQcpHv.js";import"./Typography-DERsI-Nh.js";import"./Field-CcQSziIe.js";import"./Label-DVe5uzq5.js";import"./Input-5pdyh51B.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
