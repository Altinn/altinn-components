var c=Object.defineProperty;var t=(o,a)=>c(o,"name",{value:a,configurable:!0});import{aa as u,a7 as l}from"./iframe-Djj7nMx7.js";import{b as s}from"./SearchField-y34helrw.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-bpT7swm4.js";import"./MenuListItem-C3NjqRYA.js";import"./MenuListDivider-ByMudUDz.js";import"./MenuItem-D0NJuERd.js";import"./CheckboxUncheckedIcon-QU-pW8bZ.js";import"./RadioUncheckedIcon-B-jBTO-Q.js";import"./ItemMedia-CjlqZw8f.js";import"./Avatar-CHE3z6tU.js";import"./AvatarGroup-Kr_9EF3d.js";import"./ItemLabel-BQ5U9KFr.js";import"./Heading-BqR6wBtk.js";import"./useHighlightedText-C5bx2wc4.js";import"./ItemControls-BBwmii7W.js";import"./Badge-F8vg1oHu.js";import"./Tooltip-BrOTrN7O.js";import"./ChevronRight-cpcT8Hoz.js";import"./FieldBase-uHUJds5A.js";import"./Typography-bbezlo5e.js";import"./Field-CP0FcgzQ.js";import"./Label-C5BDyr1L.js";import"./Input-C_cWayf2.js";import"./useMenu-NpRCfHXE.js";import"./InformationSquare-Cp7IwSG-.js";const A={title:"Menu/MenuSearch",component:s,tags:["autodocs"],parameters:{},args:{name:"menu-search",placeholder:"Type to search",onClear:t(()=>{},"onClear"),onChange:t(()=>{},"onChange")}},e={args:{}},r=t(o=>{const[a,n]=u.useState(""),m=t(i=>{n(i.target.value)},"onChange"),p=t(()=>{n("")},"onClear");return l.jsx(s,{...o,value:a,onChange:m,onClear:p})},"WithState"),B=["Default","WithState"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
