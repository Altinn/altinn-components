var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{a9 as i,a6 as o,c}from"./iframe-CHrIw2La.js";import{B as p}from"./BookmarkModal-rstLclg_.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-CerljkBV.js";import"./ModalBody-CqORVamM.js";import"./Section-SCYS785P.js";import"./Flex-D3C0HXvY.js";import"./Avatar-OItirj4r.js";import"./AvatarGroup-C07UlIx1.js";import"./Heading-CQfghn16.js";import"./useHighlightedText-DRlhhBgP.js";import"./ButtonGroup-CjG7aV2R.js";import"./ButtonIcon-DXsumOzA.js";import"./ButtonLabel-DuLkcmJd.js";import"./MagnifyingGlass-nwRtFTFk.js";import"./QueryLabel-B0S_s4uQ.js";import"./Plus-Dd7vCpZJ.js";import"./TextField-C639-qzF.js";import"./FieldBase-P7yogLuD.js";import"./Typography-BaLs3PTx.js";import"./Field-D57s-_KJ.js";import"./Label-DKkWOr-F.js";import"./Input-DxWRXSmX.js";const P={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),R=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,R as __namedExportsOrder,P as default};
