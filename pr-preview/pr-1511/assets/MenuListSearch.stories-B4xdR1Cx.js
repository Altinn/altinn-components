var c=Object.defineProperty;var t=(o,a)=>c(o,"name",{value:a,configurable:!0});import{aa as u,a7 as l}from"./iframe-BhAxpwwN.js";import{b as s}from"./SearchField-DJvIzKXl.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-Cm583tfe.js";import"./MenuListItem-DtlGHvbM.js";import"./MenuListDivider-1oY0_8YY.js";import"./MenuItem-BS4adxBC.js";import"./CheckboxUncheckedIcon-Bg1jMx-3.js";import"./RadioUncheckedIcon-D1LxSpMT.js";import"./ItemMedia-CKxaYzQI.js";import"./Avatar-D1tediEs.js";import"./AvatarGroup-zgDfX9Aa.js";import"./ItemLabel-BsdUlbvs.js";import"./Heading-DBYMcYob.js";import"./useHighlightedText-xGC5TId5.js";import"./ItemControls-BgBj9WEp.js";import"./Badge-fCjihXpC.js";import"./Tooltip-DrQTouNH.js";import"./ChevronRight-BvjCdpjH.js";import"./FieldBase-Ce54exsC.js";import"./Typography-Dxw402H9.js";import"./Field-NTx34InA.js";import"./Label-EZYoT7Nx.js";import"./Input-DTP9R3Ef.js";import"./useMenu-RlBuyGAx.js";import"./InformationSquare-BSi_Tl5E.js";const A={title:"Menu/MenuSearch",component:s,tags:["autodocs"],parameters:{},args:{name:"menu-search",placeholder:"Type to search",onClear:t(()=>{},"onClear"),onChange:t(()=>{},"onChange")}},e={args:{}},r=t(o=>{const[a,n]=u.useState(""),m=t(i=>{n(i.target.value)},"onChange"),p=t(()=>{n("")},"onClear");return l.jsx(s,{...o,value:a,onChange:m,onClear:p})},"WithState"),B=["Default","WithState"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
