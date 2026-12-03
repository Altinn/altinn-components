var c=Object.defineProperty;var t=(o,a)=>c(o,"name",{value:a,configurable:!0});import{aa as u,a7 as l}from"./iframe-D0AVSsIM.js";import{b as s}from"./SearchField-D3uBw2oe.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CPc5kIN1.js";import"./MenuListItem-BtapDzdC.js";import"./MenuListDivider-CzJLhTWM.js";import"./MenuItem-COEIlTu4.js";import"./CheckboxUncheckedIcon-Cm90Hh4s.js";import"./RadioUncheckedIcon-BmOe51uF.js";import"./ItemMedia-2Ju-ye6a.js";import"./Avatar-BrHKixfg.js";import"./AvatarGroup-DBXe_5a3.js";import"./ItemLabel-DlyOcro8.js";import"./Heading-DzNY6hRR.js";import"./useHighlightedText-S41AchPC.js";import"./ItemControls-Ce5s5cuG.js";import"./Badge-BfMQ_pNZ.js";import"./Tooltip-1CbRJbcx.js";import"./ChevronRight-Bsq0_UBG.js";import"./FieldBase-DYdly_pT.js";import"./Typography-Bg4MfwXH.js";import"./Field-CDKd5Nzp.js";import"./Label-BBv5ubHY.js";import"./Input-CYXNDAge.js";import"./useMenu-B7wf7qUu.js";import"./InformationSquare-6ro7vjFy.js";const A={title:"Menu/MenuSearch",component:s,tags:["autodocs"],parameters:{},args:{name:"menu-search",placeholder:"Type to search",onClear:t(()=>{},"onClear"),onChange:t(()=>{},"onChange")}},e={args:{}},r=t(o=>{const[a,n]=u.useState(""),m=t(i=>{n(i.target.value)},"onChange"),p=t(()=>{n("")},"onClear");return l.jsx(s,{...o,value:a,onChange:m,onClear:p})},"WithState"),B=["Default","WithState"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
