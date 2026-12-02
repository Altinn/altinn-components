var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-C66-Y8Qg.js";import{B as p}from"./BookmarkModal-CjNTjk7C.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-CRNVsz0O.js";import"./ModalBody-4wi78v0A.js";import"./Section-DQtnOhol.js";import"./Flex-BV_SHGZz.js";import"./Avatar-BqbvlXcW.js";import"./AvatarGroup-CZANyuUw.js";import"./Heading-CyI0sZPN.js";import"./useHighlightedText-BeWjtLO_.js";import"./ButtonGroup-ulJy_jBz.js";import"./ButtonLabel-DnwsBBGF.js";import"./MagnifyingGlass-CWRulK8y.js";import"./QueryLabel-B1KUMl6_.js";import"./Plus-BYDV72kR.js";import"./TextField-C_lVKZYH.js";import"./FieldBase-CXIeCdir.js";import"./Typography-akkBnW_9.js";import"./Field-CCB_q6Y3.js";import"./Label-BLM_2o4a.js";import"./Input-CZ4-SwEF.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
