var c=Object.defineProperty;var t=(o,a)=>c(o,"name",{value:a,configurable:!0});import{aa as u,a7 as l}from"./iframe-eMdO7q2L.js";import{b as s}from"./SearchField-BLG2NwWf.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-HOuuZ2Z1.js";import"./MenuListItem-D--s4h_0.js";import"./MenuListDivider-xophM9cF.js";import"./MenuItem-Cm9NGspS.js";import"./CheckboxUncheckedIcon-CRtI9506.js";import"./RadioUncheckedIcon-SsQdVO-6.js";import"./ItemMedia-C23VFEjv.js";import"./Avatar-D6HtZi8H.js";import"./AvatarGroup-5HOYHqNp.js";import"./ItemLabel-DtyS_GKD.js";import"./Heading-Bu7o2VlL.js";import"./useHighlightedText-CIfMeX9m.js";import"./ItemControls-C0oIYWLn.js";import"./Badge-ClBwjEw0.js";import"./Tooltip-DeACC6ol.js";import"./ChevronRight-wA4vwMx2.js";import"./FieldBase-HnVNMsq6.js";import"./Typography-C9CurScP.js";import"./Field-DtnnkD_f.js";import"./Label-CnoGwfxQ.js";import"./Input-D8EkDnlX.js";import"./useMenu-CmPGgMWR.js";import"./InformationSquare-zzP_G_u6.js";const A={title:"Menu/MenuSearch",component:s,tags:["autodocs"],parameters:{},args:{name:"menu-search",placeholder:"Type to search",onClear:t(()=>{},"onClear"),onChange:t(()=>{},"onChange")}},e={args:{}},r=t(o=>{const[a,n]=u.useState(""),m=t(i=>{n(i.target.value)},"onChange"),p=t(()=>{n("")},"onClear");return l.jsx(s,{...o,value:a,onChange:m,onClear:p})},"WithState"),B=["Default","WithState"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: MenuListSearchProps) => {
  const [q, setQ] = useState<string>('');
  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQ(event.target.value);
  };
  const onClear = () => {
    setQ('');
  };
  return <MenuListSearch {...args} value={q} onChange={onChange} onClear={onClear} />;
}`,...r.parameters?.docs?.source}}};export{e as Default,r as WithState,B as __namedExportsOrder,A as default};
