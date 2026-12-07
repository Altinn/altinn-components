var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-BNOeOh78.js";import{B as p}from"./BookmarkModal-B0SNrqVR.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-Du9L-79c.js";import"./ModalBody-D3JsUT3Y.js";import"./Section-CbSifW_U.js";import"./Flex-CL8_e7DT.js";import"./Avatar-BPO6N3F-.js";import"./AvatarGroup-DNmjudL0.js";import"./Heading-BErIlZmX.js";import"./useHighlightedText-CsaUQIH0.js";import"./ButtonGroup-D2gCAdmZ.js";import"./ButtonLabel-zFWMLVEb.js";import"./MagnifyingGlass-B9ROce7O.js";import"./QueryLabel-CY-t9oti.js";import"./Plus-pL7jnNEo.js";import"./TextField-Dk-bjCOe.js";import"./FieldBase-BIsakKL-.js";import"./Typography-BLs5c8nR.js";import"./Field-CM0Dczib.js";import"./Label-CwC2S4wO.js";import"./Input-CSo2fHRf.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
