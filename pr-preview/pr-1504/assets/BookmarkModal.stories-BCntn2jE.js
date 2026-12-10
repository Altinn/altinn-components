var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-CkqiMQsv.js";import{B as p}from"./BookmarkModal-Cao629jA.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-DYKX17f8.js";import"./ModalBody-wOoKBJui.js";import"./Section-D4ehU9d6.js";import"./Flex-BPUfJbvq.js";import"./Avatar-DvNIU9bp.js";import"./AvatarGroup-Bhb4_dqz.js";import"./Heading-DwvmWq88.js";import"./useHighlightedText-CF_je7cw.js";import"./ButtonGroup-D3Pa3EBd.js";import"./ButtonLabel-DqYShlCq.js";import"./MagnifyingGlass-Bshvr8IZ.js";import"./QueryLabel-C9LTND8K.js";import"./Plus-D6nFeqgP.js";import"./TextField-Blrs3hHZ.js";import"./FieldBase-B7WAWfiy.js";import"./Typography-7epzFWZS.js";import"./Field-jowCmO7C.js";import"./Label-CVdzzY85.js";import"./Input-DExISFx0.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
