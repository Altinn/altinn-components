var l=Object.defineProperty;var a=(e,r)=>l(e,"name",{value:r,configurable:!0});import{aa as i,a7 as o,c}from"./iframe-CI2DOTSa.js";import{B as p}from"./BookmarkModal-CM9m7V72.js";import"./preload-helper-Cc2_yIPf.js";import"./SettingsModal-Bn4IsOtI.js";import"./ModalBody-DS9Al5Hk.js";import"./Section-CpYS8ejN.js";import"./Flex-BfAY-K5l.js";import"./Avatar-B--3hL2w.js";import"./AvatarGroup-BKhrKcm9.js";import"./Heading-DXdw1r5U.js";import"./useHighlightedText-CbfmAxv-.js";import"./ButtonGroup-DTpNS14N.js";import"./ButtonLabel-DShKcQOt.js";import"./MagnifyingGlass-mWsCKvsr.js";import"./QueryLabel-DhizEEzk.js";import"./Plus-C7d3LPMj.js";import"./TextField-DagkoRKl.js";import"./FieldBase-BcO4aKFU.js";import"./Typography-BxEcaSQX.js";import"./Field-VaLL_i6f.js";import"./Label-BzVDMx1f.js";import"./Input-DwENvugx.js";const K={title:"Bookmarks/BookmarkModal",component:p,args:{title:"Lagre søk",closeTitle:"Lukk",params:[{type:"search",label:"skatt"},{type:"filter",label:"Krever handling"}],titleField:{placeholder:"Uten navn"},buttons:[{label:"Lagre"},{label:"Avbryt",variant:"outline"}]},parameters:{layout:"centered"}},t=a(e=>{const[r,s]=i.useState(!0),n=a(()=>{s(m=>!m)},"onToggle");return o.jsxs(o.Fragment,{children:[o.jsx(c,{onClick:n,children:"Open modal"}),o.jsx(p,{...e,open:r,onClose:n})]})},"Default"),P=["Default"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: BookmarkModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <BookmarkModal {...args} open={open} onClose={onToggle} />
    </>;
}`,...t.parameters?.docs?.source}}};export{t as Default,P as __namedExportsOrder,K as default};
