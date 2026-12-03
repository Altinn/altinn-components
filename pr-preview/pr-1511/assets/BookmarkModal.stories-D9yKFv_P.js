var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-DzRRTq0i.js";import{B as p}from"./BookmarkModal-CqcATGmA.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-DTZRomgV.js";import"./ModalBody-CmfzEaCb.js";import"./Section-Qh6yW97k.js";import"./Flex-0KEHBv7Z.js";import"./Avatar-DvrbrSX0.js";import"./AvatarGroup-Da3UbA-i.js";import"./Heading-CnKTsUG7.js";import"./useHighlightedText-DWXfA_ot.js";import"./ButtonGroup-B2tGH8wK.js";import"./ButtonLabel-MANDZvW2.js";import"./MagnifyingGlass-DzfWzwD_.js";import"./QueryLabel-DOMUqrh2.js";import"./Plus-QQfzyRt3.js";import"./TextField-yx7yHQOh.js";import"./FieldBase-CYkUBVNX.js";import"./Typography-CDdn8VOR.js";import"./Field-ZxVr-1uU.js";import"./Label-BNSJaNna.js";import"./Input-BfReZFE_.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
