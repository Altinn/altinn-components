var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-BhAxpwwN.js";import{B as p}from"./BookmarkModal-BQdySU7P.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-CgwlIpO8.js";import"./ModalBody-CE3ntHGy.js";import"./Section-Dm7XHRzb.js";import"./Flex-ygVVEuiF.js";import"./Avatar-D1tediEs.js";import"./AvatarGroup-zgDfX9Aa.js";import"./Heading-DBYMcYob.js";import"./useHighlightedText-xGC5TId5.js";import"./ButtonGroup-CqBFTh8e.js";import"./ButtonLabel-Cn5g93v5.js";import"./MagnifyingGlass-Cm583tfe.js";import"./QueryLabel-Bas8O-x6.js";import"./Plus-CaNnYrpo.js";import"./TextField-3mlAcsqY.js";import"./FieldBase-Ce54exsC.js";import"./Typography-Dxw402H9.js";import"./Field-NTx34InA.js";import"./Label-EZYoT7Nx.js";import"./Input-DTP9R3Ef.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
