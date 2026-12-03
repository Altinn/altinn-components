var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-eMdO7q2L.js";import{B as p}from"./BookmarkModal-B3ahJTa4.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-C5DJ9OlG.js";import"./ModalBody-swxdqW55.js";import"./Section-CfBij336.js";import"./Flex-DiW2Rk-J.js";import"./Avatar-D6HtZi8H.js";import"./AvatarGroup-5HOYHqNp.js";import"./Heading-Bu7o2VlL.js";import"./useHighlightedText-CIfMeX9m.js";import"./ButtonGroup-DpLsyjUl.js";import"./ButtonLabel-Cg2yk_UA.js";import"./MagnifyingGlass-HOuuZ2Z1.js";import"./QueryLabel-MZw9SZdR.js";import"./Plus-DimAiPNs.js";import"./TextField-dk35QXUE.js";import"./FieldBase-HnVNMsq6.js";import"./Typography-C9CurScP.js";import"./Field-DtnnkD_f.js";import"./Label-CnoGwfxQ.js";import"./Input-D8EkDnlX.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
