var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-ECh6I65M.js";import{B as p}from"./BookmarkModal-BrNmH48h.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-DIAwXFyN.js";import"./ModalBody-BrMstPzf.js";import"./Section-CwZw6SXP.js";import"./Flex-Bi05-Rf6.js";import"./Avatar-Lpn5cNSv.js";import"./AvatarGroup-ROrb_UQN.js";import"./Heading-lWNBrLrt.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./ButtonGroup-kSBwwl0f.js";import"./ButtonLabel-Ble24Igz.js";import"./MagnifyingGlass-Cb-jR0gY.js";import"./QueryLabel-DVvl5NTv.js";import"./Plus-k1MPPpWE.js";import"./TextField-BnCiDkrA.js";import"./FieldBase-B5WtmU8r.js";import"./Typography-B5fIEvsu.js";import"./Field-C7eCcFzP.js";import"./Label-B5mqGHVC.js";import"./Input-DOv10o5l.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
