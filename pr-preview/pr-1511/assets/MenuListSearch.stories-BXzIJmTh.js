var c=Object.defineProperty;var t=(o,a)=>c(o,"name",{value:a,configurable:!0});import{aa as u,a7 as l}from"./iframe-C46QQvZW.js";import{b as s}from"./SearchField-ChcqUgz-.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DDNGxOIZ.js";import"./MenuListItem-HZo4-9tQ.js";import"./MenuListDivider-DD849hWs.js";import"./MenuItem-BbhjaW6_.js";import"./CheckboxUncheckedIcon-6PpIzf7z.js";import"./RadioUncheckedIcon-DQsB3Wmm.js";import"./ItemMedia-CYdVPzO3.js";import"./Avatar-Db2ed2uU.js";import"./AvatarGroup-B4ld7SaB.js";import"./ItemLabel-flXe__Nc.js";import"./Heading-DfsSFnmA.js";import"./useHighlightedText-DWZLfV81.js";import"./ItemControls-BtLX3MUI.js";import"./Badge-DeRvBitZ.js";import"./Tooltip-B2JRNLJb.js";import"./ChevronRight-q1S9DEAI.js";import"./FieldBase-4mwEUztj.js";import"./Typography-DH91-W4s.js";import"./Field-BlB_EjT-.js";import"./Label-Ck_yDBKf.js";import"./Input-BCVIyxsJ.js";import"./useMenu-B8w0UiGS.js";import"./InformationSquare-DqNocXis.js";const A={title:"Menu/MenuSearch",component:s,tags:["autodocs"],parameters:{},args:{name:"menu-search",placeholder:"Type to search",onClear:t(()=>{},"onClear"),onChange:t(()=>{},"onChange")}},e={args:{}},r=t(o=>{const[a,n]=u.useState(""),m=t(i=>{n(i.target.value)},"onChange"),p=t(()=>{n("")},"onClear");return l.jsx(s,{...o,value:a,onChange:m,onClear:p})},"WithState"),B=["Default","WithState"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
