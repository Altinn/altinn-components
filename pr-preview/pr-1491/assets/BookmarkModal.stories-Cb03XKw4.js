var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-Djj7nMx7.js";import{B as p}from"./BookmarkModal-Ca8gWn23.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-C3OVD6n1.js";import"./ModalBody-CXSdSM6I.js";import"./Section-BaowqQPy.js";import"./Flex-DiQzZ4Y_.js";import"./Avatar-CHE3z6tU.js";import"./AvatarGroup-Kr_9EF3d.js";import"./Heading-BqR6wBtk.js";import"./useHighlightedText-C5bx2wc4.js";import"./ButtonGroup-CXWjcima.js";import"./ButtonLabel-BkV40JTg.js";import"./MagnifyingGlass-bpT7swm4.js";import"./QueryLabel-Fab3wk_G.js";import"./Plus-q8BAm1Kd.js";import"./TextField-UfKDxjcp.js";import"./FieldBase-uHUJds5A.js";import"./Typography-bbezlo5e.js";import"./Field-CP0FcgzQ.js";import"./Label-C5BDyr1L.js";import"./Input-C_cWayf2.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
