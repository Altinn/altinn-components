var c=Object.defineProperty;var t=(o,a)=>c(o,"name",{value:a,configurable:!0});import{aa as u,a7 as l}from"./iframe-D8hOO0dM.js";import{b as s}from"./SearchField-DnHWSxYO.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CXQasNT1.js";import"./MenuListItem-Ce6ckdSA.js";import"./MenuListDivider-Czcr1oCp.js";import"./MenuItem-DT_tHNSg.js";import"./CheckboxUncheckedIcon-BE1FUHGX.js";import"./RadioUncheckedIcon-CllgaUm1.js";import"./ItemMedia-B2vHy052.js";import"./Avatar-288Ghe-k.js";import"./AvatarGroup-BNEz0P1g.js";import"./ItemLabel-DTeXh9_m.js";import"./Heading-DSlenZS3.js";import"./useHighlightedText-CvJWWShj.js";import"./ItemControls-CnysG8hR.js";import"./Badge-C4UlujNp.js";import"./Tooltip-BqpqMCAr.js";import"./ChevronRight-CDKpWj79.js";import"./FieldBase--bai6zx2.js";import"./Typography-ShrJiowu.js";import"./Field-B2dg-tvG.js";import"./Label-_S0zVM2n.js";import"./Input-o-jMmMi3.js";import"./useMenu-L_7W9HDC.js";import"./InformationSquare-Vg6ogPBb.js";const A={title:"Menu/MenuSearch",component:s,tags:["autodocs"],parameters:{},args:{name:"menu-search",placeholder:"Type to search",onClear:t(()=>{},"onClear"),onChange:t(()=>{},"onChange")}},e={args:{}},r=t(o=>{const[a,n]=u.useState(""),m=t(i=>{n(i.target.value)},"onChange"),p=t(()=>{n("")},"onClear");return l.jsx(s,{...o,value:a,onChange:m,onClear:p})},"WithState"),B=["Default","WithState"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
