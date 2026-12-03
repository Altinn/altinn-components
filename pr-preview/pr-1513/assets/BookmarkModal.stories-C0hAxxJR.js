var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-DIxE6sJN.js";import{B as p}from"./BookmarkModal-CbnOmygb.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-DjM8iRID.js";import"./ModalBody-DaxS-pl-.js";import"./Section-CgF5zl0I.js";import"./Flex-B6lWoUZd.js";import"./Avatar-C4R2Z1OO.js";import"./AvatarGroup-BZNX09N3.js";import"./Heading-JPO-6hug.js";import"./useHighlightedText-CHerhJRE.js";import"./ButtonGroup-We6ZulBQ.js";import"./ButtonLabel-V22ciRfd.js";import"./MagnifyingGlass-B6lLl18c.js";import"./QueryLabel-r0d2I3FA.js";import"./Plus-DMXURPUI.js";import"./TextField-C4lLT7Fk.js";import"./FieldBase-CiIjOp4M.js";import"./Typography-noJrwSoq.js";import"./Field-DniVPZ1n.js";import"./Label-CbZA5dIm.js";import"./Input-G8XgHgRJ.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
