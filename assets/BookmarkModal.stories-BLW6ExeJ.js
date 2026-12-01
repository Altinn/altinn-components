var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-X8MDJgdP.js";import{B as p}from"./BookmarkModal-DdTP_OjK.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-DVV8crJh.js";import"./ModalBody-BtltqjTI.js";import"./Section-UddZoUWs.js";import"./Flex-Bww53x6J.js";import"./Avatar-D8mJ0EyW.js";import"./AvatarGroup-AO7ZTHMV.js";import"./Heading-Di-_S6CK.js";import"./useHighlightedText-CChPacHo.js";import"./ButtonGroup-CjLsgJyE.js";import"./ButtonLabel-CJnttSBo.js";import"./MagnifyingGlass-xvd-AQNI.js";import"./QueryLabel-CSpyMfbH.js";import"./Plus-D_HGlOaV.js";import"./TextField-CLfvhKWF.js";import"./FieldBase-BRs6UoTy.js";import"./Typography-XJ-i_00H.js";import"./Field-D-aeTecj.js";import"./Label-CukGX9Ts.js";import"./Input-Dhj8An05.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
