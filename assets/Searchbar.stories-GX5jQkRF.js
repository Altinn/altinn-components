"use client";var G=Object.defineProperty;var t=(s,e)=>G(s,"name",{value:e,configurable:!0});import{ab as b,al as L,a8 as n,a3 as D,I as Q,c as j,T as N}from"./iframe-DVBLGhVg.js";import{u as V}from"./useIsDesktop-Cz1w8BWm.js";import{g as $}from"./commonTexts-BUARaScG.js";import{S as J}from"./MagnifyingGlass-CuAP_JV3.js";import{A as K}from"./AutocompleteItem-B9d0EA2o.js";import{S as z}from"./Section-Ccqgc8bv.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuItem-DDukmFaA.js";import"./CheckboxUncheckedIcon-DYkBJe5J.js";import"./RadioUncheckedIcon-DDrMsK2Y.js";import"./ItemMedia-DxVxd9HS.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./ItemLabel-BBf_cMg6.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ItemControls-1-bXc3d7.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./ChevronRight-BT-5UNSI.js";import"./useMenu-SbZoRi0y.js";import"./QueryLabel-MvBBu9KQ.js";import"./Plus-DNNnSv8I.js";import"./MenuListItem-Bwr8fGhS.js";import"./MenuListDivider-CUktSJI9.js";import"./Flex-CfIMh9Fh.js";const T=t(({className:s,autocomplete:e,expanded:r=!1,onClose:a,tabIndex:o,useGlobalHeader:p=!1,...i})=>{const[m,g]=b.useState(!1),[f,c]=b.useState(void 0),{previousId:l,openId:v}=L(),H=V(),w=t(d=>{const h=d.target?.attributes?.getNamedItem("data-testid")?.value;d?.relatedTarget?.closest('[data-autocomplete="true"]')||d.relatedTarget===null||(h==="search-button-clear"||h==="search-button-close"||h==="searchbar-input"&&d.relatedTarget?.getAttribute("data-testid")!=="searchbar-input"&&d.relatedTarget?.getAttribute("data-testid")!=="search-button-clear"&&d.relatedTarget?.getAttribute("data-testid")!=="search-button-close"&&d.relatedTarget?.getAttribute("data-testid")!=="autocomplete-list")&&(H||l!=="menu"?a?.():v("menu"))},"onBlurCapture");return n.jsxs(P,{className:s,expanded:r,autocomplete:!!e,onBlurCapture:w,useGlobalHeader:p,children:[n.jsx(M,{...i,expanded:r,onClose:a,tabIndex:o,...e&&{controlsId:"searchbar-autocomplete",activeDescendantId:f},onFocus:t(d=>{i?.onFocus?.(d),m||g(!0)},"onFocus"),onBlur:t(d=>{i?.onBlur?.(d),m&&g(!1)},"onBlur")}),e&&n.jsx(K,{...e,expanded:r,keyboardEvents:m,onSelect:a,id:"searchbar-autocomplete",onActiveItemIdChange:c})]})},"Searchbar");T.__docgenInfo={description:"",methods:[],displayName:"Searchbar",props:{name:{required:!0,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},closeButtonAltText:{required:!1,tsType:{name:"string"},description:""},clearButtonAltText:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},onFocus:{required:!1,tsType:{name:"FocusEventHandler"},description:""},onBlur:{required:!1,tsType:{name:"FocusEventHandler"},description:""},onChange:{required:!1,tsType:{name:"ChangeEventHandler"},description:""},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onEnter:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},tabIndex:{required:!1,tsType:{name:"number"},description:""},controlsId:{required:!1,tsType:{name:"string"},description:""},activeDescendantId:{required:!1,tsType:{name:"string"},description:"Id of the active suggestion"},autocomplete:{required:!1,tsType:{name:"AutocompleteProps"},description:""},useGlobalHeader:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const U="_searchbar_1lexx_1",X="_searchbarExpanded_1lexx_14",Y="_searchbarLocal_1lexx_22",F={searchbar:U,searchbarExpanded:X,searchbarLocal:Y},P=t(({className:s,children:e,expanded:r=!1,onBlurCapture:a,autocomplete:o=!1,useGlobalHeader:p=!1})=>{const i=D(F.searchbar,s,r&&F.searchbarExpanded,p&&F.searchbarLocal);return n.jsx("div",{className:i,"data-autocomplete":o,onBlurCapture:a,children:e})},"SearchbarBase");P.__docgenInfo={description:"",methods:[],displayName:"SearchbarBase",props:{className:{required:!1,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},autocomplete:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onBlurCapture:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLDivElement>",elements:[{name:"HTMLDivElement"}]},description:""},useGlobalHeader:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const W="_field_uxhly_1",Z="_icon_uxhly_10",ee="_input_uxhly_17",te="_clear_uxhly_45",ne="_dismiss_uxhly_62",q={field:W,icon:Z,input:ee,clear:te,dismiss:ne},M=t(({className:s,expanded:e,name:r="q",value:a,placeholder:o,closeButtonAltText:p,clearButtonAltText:i,onFocus:m,onBlur:g,onChange:f,onClear:c,onClose:l,onEnter:v,tabIndex:H,controlsId:w,activeDescendantId:d})=>{const h=b.useRef(null),C=$(L().languageCode),R=t(B=>{B.key==="Escape"&&h.current?.blur(),B.key==="Enter"&&(h.current?.blur(),v?.())},"handleOnKeyUp");return n.jsxs("div",{className:D(q.field,s),children:[n.jsx("input",{ref:h,onFocus:m,onBlur:g,name:r,value:a,onChange:f,placeholder:o??C.search,className:q.input,onKeyUp:R,type:"text",autoComplete:"off",autoCapitalize:"off",enterKeyHint:"search",spellCheck:!1,"aria-autocomplete":"list",tabIndex:H??0,"aria-expanded":e,"data-testid":"searchbar-input","aria-controls":w,"aria-activedescendant":d,role:"combobox"}),n.jsx(Q,{svgElement:J,className:q.icon}),a&&n.jsx(j,{rounded:!0,size:"xs",variant:"tinted",className:q.clear,onClick:c,"data-testid":"search-button-clear","aria-label":i??C.clearSearch,children:n.jsx(N,{"aria-hidden":!0})})||e&&n.jsx(j,{size:"sm",variant:"ghost",className:q.dismiss,onClick:l,"data-testid":"search-button-close","aria-label":p??C.closeSearch,children:n.jsx(N,{"aria-hidden":!0})})]})},"SearchbarField");M.__docgenInfo={description:"",methods:[],displayName:"SearchbarField",props:{name:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'q'",computed:!1}},value:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:""},closeButtonAltText:{required:!1,tsType:{name:"string"},description:""},clearButtonAltText:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},onFocus:{required:!1,tsType:{name:"FocusEventHandler"},description:""},onBlur:{required:!1,tsType:{name:"FocusEventHandler"},description:""},onChange:{required:!1,tsType:{name:"ChangeEventHandler"},description:""},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onEnter:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},tabIndex:{required:!1,tsType:{name:"number"},description:""},controlsId:{required:!1,tsType:{name:"string"},description:""},activeDescendantId:{required:!1,tsType:{name:"string"},description:"Id of the active suggestion"}}};const{expect:u,userEvent:ae,waitFor:S,within:O}=__STORYBOOK_MODULE_TEST__,we={title:"Layout/Searchbar",component:T,tags:["experimental"],parameters:{},args:{placeholder:"Search",name:"search",expanded:!0}},E={args:{expanded:!1}},k=t(()=>n.jsx(T,{name:"search",placeholder:"Søk i Altinn"}),"GlobalSearch"),I=t(()=>n.jsx(T,{name:"search",placeholder:"Søk i innboksen"}),"InboxSearch"),y=t(s=>{const[e,r]=b.useState(s.value||""),[a,o]=b.useState(s.expanded||!1),p=t(c=>{r(c.target.value)},"onChange"),i=t(()=>{r("")},"onClear"),f={items:[...[{id:"inbox",label:e?()=>n.jsxs("span",{children:[n.jsx("mark",{children:e})," i innboksen"]}):"Alt i innboksen"},{id:"global",label:e?()=>n.jsxs("span",{children:[n.jsx("mark",{children:e})," i hele Altinn"]}):"Alt i hele Altinn"}].map(c=>({...c,groupId:"1",ariaLabel:`Søk etter ${e} i ${c.label}`,type:"scope"}))].map(c=>({...c,onClick:t(()=>{console.info("clicked",JSON.stringify(c))},"onClick")}))};return n.jsx(T,{...s,name:"search",placeholder:"Søk i innboksen",autocomplete:f,value:e,onChange:p,onClear:i,expanded:a,onFocus:t(()=>o(!0),"onFocus"),onClose:t(()=>{o(!1)},"onClose")})},"InboxScopes"),A=t(()=>n.jsx(z,{style:{minHeight:"176px"},children:n.jsx(y,{name:"search",expanded:!0,value:"skatt"})}),"InboxScopesExpanded"),_={args:{placeholder:"Søk i innboks",expanded:!0,autocomplete:{groups:{2:{title:"2 treff i innboks"}},items:[{as:"a",role:"scope",title:"alt i innboksen",id:"1a",groupId:"1",href:"#",label:"Alt i innboks",badge:{label:"2"}},{role:"scope",title:"alt i Altinn",id:"1b",groupId:"1",href:"#",label:"Alt i hele Altinn",badge:{label:"2"}},{id:"d1",role:"dialog",groupId:"2",href:"#",title:"Skattemelding 2024"},{id:"d2",role:"dialog",groupId:"2",href:"#",title:"Skattemelding 2025"}]}}},x=t(s=>{const[e,r]=b.useState(""),[a,o]=b.useState(!1),p=t(l=>{r(l.target.value)},"onChange"),i=t(()=>{r("")},"onClear"),m=[{id:"inbox",label:e?()=>n.jsxs("span",{children:[n.jsx("mark",{children:e})," i innboksen"]}):"Alt i innboksen"},{id:"global",label:e?()=>n.jsxs("span",{children:[n.jsx("mark",{children:e})," i hele Altinn"]}):"Alt i hele Altinn"}].map(l=>({...l,groupId:"1",type:"scope"})),g=e?[{id:"d1",type:"dialog",title:"Skattemelding 2024",onClick:t(()=>alert("skatt24"),"onClick")},{id:"d2",type:"dialog",title:"Skattemelding 2025",onClick:t(()=>alert("skatt24"),"onClick")}].filter(l=>l.title.toLowerCase().includes((e??"").toLowerCase())).map(l=>({...l,type:"dialog",groupId:"2"})):[],f=[...m,...g].map((l,v)=>({...l,onClick:t(()=>{console.info("clicked item at index:"+v,JSON.stringify(l))},"onClick")})),c={groups:{2:{title:`${g.length} treff i innboksen`}},items:f};return n.jsx(T,{...s,autocomplete:c,value:e,onChange:p,onClear:i,expanded:a,onFocus:t(()=>o(!0),"onFocus"),onClose:t(()=>{o(!1)},"onClose")})},"ControlledState");x.play=async({canvasElement:s})=>{const e=O(s),r=ae.setup(),a=e.getByRole("combobox");await r.type(a,"skatt"),await S(()=>u(a).toHaveAttribute("aria-expanded","true"));const o=e.getByRole("listbox");u(a).toHaveAttribute("aria-controls",o.id);const p=O(o).getAllByRole("option");u(p.length).toBeGreaterThanOrEqual(1),u(s.querySelectorAll('[role="menuitem"], [role="menu"]')).toHaveLength(0),await r.click(e.getByLabelText("Skattemelding 2024")),await S(()=>u(a).toHaveAttribute("aria-expanded","false")),await r.click(e.getByTestId("search-button-clear")),u(a).toHaveValue(""),await r.type(a,"skatt"),await S(()=>u(a).toHaveAttribute("aria-expanded","true")),await r.keyboard("{ArrowDown}{ArrowDown}"),await S(()=>{const i=s.querySelector('[data-active="true"]');u(i).toBeTruthy(),u(a).toHaveAttribute("aria-activedescendant",i?.id)}),await r.keyboard("{Enter}"),await S(()=>u(a).toHaveAttribute("aria-expanded","false"))};k.__docgenInfo={description:"",methods:[],displayName:"GlobalSearch"};I.__docgenInfo={description:"",methods:[],displayName:"InboxSearch"};y.__docgenInfo={description:"",methods:[],displayName:"InboxScopes",props:{name:{required:!0,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:""},closeButtonAltText:{required:!1,tsType:{name:"string"},description:""},clearButtonAltText:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},onFocus:{required:!1,tsType:{name:"FocusEventHandler"},description:""},onBlur:{required:!1,tsType:{name:"FocusEventHandler"},description:""},onChange:{required:!1,tsType:{name:"ChangeEventHandler"},description:""},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onEnter:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},tabIndex:{required:!1,tsType:{name:"number"},description:""},controlsId:{required:!1,tsType:{name:"string"},description:""},activeDescendantId:{required:!1,tsType:{name:"string"},description:"Id of the active suggestion"},autocomplete:{required:!1,tsType:{name:"AutocompleteProps"},description:""},useGlobalHeader:{required:!1,tsType:{name:"boolean"},description:""}}};A.__docgenInfo={description:"",methods:[],displayName:"InboxScopesExpanded"};x.__docgenInfo={description:"",methods:[{name:"play",docblock:null,modifiers:["static"],params:[{name:"{ canvasElement }: { canvasElement: HTMLElement }",optional:!1,type:{name:"signature",type:"object",raw:"{ canvasElement: HTMLElement }",signature:{properties:[{key:"canvasElement",value:{name:"HTMLElement",required:!0}}]}}}],returns:null}],displayName:"ControlledState",props:{name:{required:!0,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:""},closeButtonAltText:{required:!1,tsType:{name:"string"},description:""},clearButtonAltText:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},onFocus:{required:!1,tsType:{name:"FocusEventHandler"},description:""},onBlur:{required:!1,tsType:{name:"FocusEventHandler"},description:""},onChange:{required:!1,tsType:{name:"ChangeEventHandler"},description:""},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onEnter:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},tabIndex:{required:!1,tsType:{name:"number"},description:""},controlsId:{required:!1,tsType:{name:"string"},description:""},activeDescendantId:{required:!1,tsType:{name:"string"},description:"Id of the active suggestion"},autocomplete:{required:!1,tsType:{name:"AutocompleteProps"},description:""},useGlobalHeader:{required:!1,tsType:{name:"boolean"},description:""}}};const Fe=["Default","GlobalSearch","InboxSearch","InboxScopes","InboxScopesExpanded","Expanded","ControlledState"];E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: false
  }
}`,...E.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => {
  return <Searchbar name="search" placeholder="Søk i Altinn" />;
}`,...k.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`() => {
  return <Searchbar name="search" placeholder="Søk i innboksen" />;
}`,...I.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args: SearchbarProps) => {
  const [q, setQ] = useState<string>(args.value || '');
  const [searchOpen, setSearchOpen] = useState<boolean>(args.expanded || false);
  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQ(event.target.value);
  };
  const onClear = () => {
    setQ('');
  };
  const scopes: AutocompleteItemProps[] = [{
    id: 'inbox',
    label: q ? () => {
      return <span>
                <mark>{q}</mark> i innboksen
              </span>;
    } : 'Alt i innboksen'
  }, {
    id: 'global',
    label: q ? () => {
      return <span>
                <mark>{q}</mark> i hele Altinn
              </span>;
    } : 'Alt i hele Altinn'
  }].map(item => {
    return {
      ...item,
      groupId: '1',
      ariaLabel: \`Søk etter \${q} i \${item.label}\`,
      type: 'scope'
    };
  });
  const autocompleteItems: AutocompleteItemProps[] = [...scopes].map(item => {
    return {
      ...item,
      onClick: () => {
        console.info('clicked', JSON.stringify(item));
      }
    };
  });
  const autocomplete: AutocompleteProps = {
    items: autocompleteItems
  };
  return <Searchbar {...args} name="search" placeholder="Søk i innboksen" autocomplete={autocomplete} value={q} onChange={onChange} onClear={onClear} expanded={searchOpen} onFocus={() => setSearchOpen(true)} onClose={() => {
    setSearchOpen(false);
  }} />;
}`,...y.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => {
  return <Section style={{
    minHeight: '176px'
  }}>
      <InboxScopes name="search" expanded value="skatt" />
    </Section>;
}`,...A.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Søk i innboks',
    expanded: true,
    autocomplete: {
      groups: {
        2: {
          title: '2 treff i innboks'
        }
      },
      items: [{
        as: 'a',
        role: 'scope',
        title: 'alt i innboksen',
        id: '1a',
        groupId: '1',
        href: '#',
        label: 'Alt i innboks',
        badge: {
          label: '2'
        }
      }, {
        role: 'scope',
        title: 'alt i Altinn',
        id: '1b',
        groupId: '1',
        href: '#',
        label: 'Alt i hele Altinn',
        badge: {
          label: '2'
        }
      }, {
        id: 'd1',
        role: 'dialog',
        groupId: '2',
        href: '#',
        title: 'Skattemelding 2024'
      }, {
        id: 'd2',
        role: 'dialog',
        groupId: '2',
        href: '#',
        title: 'Skattemelding 2025'
      }]
    }
  }
}`,..._.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`(args: SearchbarProps) => {
  const [q, setQ] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQ(event.target.value);
  };
  const onClear = () => {
    setQ('');
  };
  const scopes: AutocompleteItemProps[] = [{
    id: 'inbox',
    label: q ? () => {
      return <span>
                <mark>{q}</mark> i innboksen
              </span>;
    } : 'Alt i innboksen'
  }, {
    id: 'global',
    label: q ? () => {
      return <span>
                <mark>{q}</mark> i hele Altinn
              </span>;
    } : 'Alt i hele Altinn'
  }].map(item => {
    return {
      ...item,
      groupId: '1',
      type: 'scope'
    };
  });
  const suggestions: AutocompleteItemProps[] = q ? [{
    id: 'd1',
    type: 'dialog',
    title: 'Skattemelding 2024',
    onClick: () => alert('skatt24')
  }, {
    id: 'd2',
    type: 'dialog',
    title: 'Skattemelding 2025',
    onClick: () => alert('skatt24')
  }].filter(item => item.title.toLowerCase().includes((q ?? '').toLowerCase())).map(item => {
    return {
      ...item,
      type: 'dialog',
      groupId: '2'
    };
  }) : [];
  const autocompleteItems: AutocompleteItemProps[] = [...scopes, ...suggestions].map((item, index) => {
    return {
      ...item,
      onClick: () => {
        console.info('clicked item at index:' + index, JSON.stringify(item));
      }
    };
  });
  const autocomplete: AutocompleteProps = {
    groups: {
      2: {
        title: \`\${suggestions.length} treff i innboksen\`
      }
    },
    items: autocompleteItems
  };
  return <Searchbar {...args} autocomplete={autocomplete} value={q} onChange={onChange} onClear={onClear} expanded={searchOpen} onFocus={() => setSearchOpen(true)} onClose={() => {
    setSearchOpen(false);
  }} />;
}`,...x.parameters?.docs?.source}}};export{x as ControlledState,E as Default,_ as Expanded,k as GlobalSearch,y as InboxScopes,A as InboxScopesExpanded,I as InboxSearch,Fe as __namedExportsOrder,we as default};
