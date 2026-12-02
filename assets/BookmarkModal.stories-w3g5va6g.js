var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-B8utoYo0.js";import{B as p}from"./BookmarkModal--fSNyMqg.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-CJ78vtTV.js";import"./ModalBody-Bb3wYGlb.js";import"./Section-CbEUrWVH.js";import"./Flex-BmmdMY4O.js";import"./Avatar-DXqPgzWI.js";import"./AvatarGroup-aK2KD3X_.js";import"./Heading-Divs6mXS.js";import"./useHighlightedText-fDxSU65G.js";import"./ButtonGroup-XTTCsTik.js";import"./ButtonLabel-DDyG1yeN.js";import"./MagnifyingGlass-CgNhSjdO.js";import"./QueryLabel-WZffjq2n.js";import"./Plus-u-ZHEW5t.js";import"./TextField-CfxlvXAx.js";import"./FieldBase-mICxAFrZ.js";import"./Typography-BxPbgolM.js";import"./Field-DbtwryVI.js";import"./Label-HdxKTN0T.js";import"./Input-B6uTckM8.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
