var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{a9 as i,a6 as o,c}from"./iframe-BxWaoqj6.js";import{B as p}from"./BookmarkModal-DsckXHyL.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-xxnCk9PD.js";import"./ModalBody-CCo1nqvc.js";import"./Section-D0OTs8ua.js";import"./Flex-Bp8rOj83.js";import"./Avatar-DLuAbd1f.js";import"./AvatarGroup-q3934wy9.js";import"./Heading-CVggwL1y.js";import"./useHighlightedText-Ce00kPv4.js";import"./ButtonGroup-CiA0jhgm.js";import"./ButtonIcon-DHH328cU.js";import"./ButtonLabel-BYbIZZ7a.js";import"./MagnifyingGlass-CL1CHdMD.js";import"./QueryLabel-DWXFCo5j.js";import"./Plus-B3MDbgHw.js";import"./TextField-Bp0fdoq5.js";import"./FieldBase-Dqb8O7n0.js";import"./Typography-BzRcBAI3.js";import"./Field-DmH9AhID.js";import"./Label-8X40YOKl.js";import"./Input-D9lwScMC.js";const P={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),R=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,R as __namedExportsOrder,P as default};
