var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-YeRSlJ9A.js";import{B as p}from"./BookmarkModal-nnzMc16V.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-fuIVNtVR.js";import"./ModalBody-DLB6MUY2.js";import"./Section-DIO8EMPZ.js";import"./Flex-UuIU89QQ.js";import"./Avatar-BxK-zm77.js";import"./AvatarGroup-B_1cMmZx.js";import"./Heading-T0wCuiQy.js";import"./useHighlightedText-bxHcTkKK.js";import"./ButtonGroup-BJ6zrPgx.js";import"./ButtonLabel-Nvy9Weh1.js";import"./MagnifyingGlass-C0WU-JEj.js";import"./QueryLabel-BBz3Ijx3.js";import"./Plus-DteR2Ei1.js";import"./TextField-C5UCVoIU.js";import"./FieldBase-CD572keS.js";import"./Typography-u6q4tno2.js";import"./Field-BcQxY2Pn.js";import"./Label-B23M88cu.js";import"./Input-CmzwgBJm.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
