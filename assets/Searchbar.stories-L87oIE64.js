import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{At as r,Dn as i,Mt as a,Nt as o,Pt as s,a as c,kt as l,n as u,o as d,on as f,r as p}from"./iframe-DOKdghws.js";import{n as m,t as ee}from"./MagnifyingGlass-P0eOH7OI.js";import{n as te,t as ne}from"./commonTexts-DSVLnoOC.js";import{n as re,t as ie}from"./useIsDesktop-CqsDXAm-.js";import{n as h,t as g}from"./AutocompleteItem-CRipxxlO.js";import{n as _,t as v}from"./Section-CtdSFv9d.js";var y,b,x;function S(){return(S=t((()=>{y=i(),h(),oe(),B(),c(),ie(),b=f(),x=({className:e,autocomplete:t,expanded:n=!1,onClose:r,tabIndex:i,useGlobalHeader:a=!1,...o})=>{let[s,c]=(0,y.useState)(!1),[l,u]=(0,y.useState)(void 0),{previousId:f,openId:p}=d(),m=re();return(0,b.jsxs)(k,{className:e,expanded:n,autocomplete:!!t,onBlurCapture:e=>{let t=e.target?.attributes?.getNamedItem(`data-testid`)?.value;e?.relatedTarget?.closest(`[data-autocomplete="true"]`)||e.relatedTarget===null||(t===`search-button-clear`||t===`search-button-close`||t===`searchbar-input`&&e.relatedTarget?.getAttribute(`data-testid`)!==`searchbar-input`&&e.relatedTarget?.getAttribute(`data-testid`)!==`search-button-clear`&&e.relatedTarget?.getAttribute(`data-testid`)!==`search-button-close`&&e.relatedTarget?.getAttribute(`data-testid`)!==`autocomplete-list`)&&(m||f!==`menu`?r?.():p(`menu`))},useGlobalHeader:a,children:[(0,b.jsx)(z,{...o,expanded:n,onClose:r,tabIndex:i,...t&&{controlsId:`searchbar-autocomplete`,activeDescendantId:l},onFocus:e=>{o?.onFocus?.(e),s||c(!0)},onBlur:e=>{o?.onBlur?.(e),s&&c(!1)}}),t&&(0,b.jsx)(g,{...t,expanded:n,keyboardEvents:s,onSelect:r,id:`searchbar-autocomplete`,onActiveItemIdChange:u})]})},x.__docgenInfo={description:``,methods:[],displayName:`Searchbar`,props:{name:{required:!0,tsType:{name:`string`},description:``},value:{required:!1,tsType:{name:`string`},description:``},className:{required:!1,tsType:{name:`string`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},closeButtonAltText:{required:!1,tsType:{name:`string`},description:``},clearButtonAltText:{required:!1,tsType:{name:`string`},description:``},placeholder:{required:!1,tsType:{name:`string`},description:``},onFocus:{required:!1,tsType:{name:`FocusEventHandler`},description:``},onBlur:{required:!1,tsType:{name:`FocusEventHandler`},description:``},onChange:{required:!1,tsType:{name:`ChangeEventHandler`},description:``},onClear:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onClose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onEnter:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},tabIndex:{required:!1,tsType:{name:`number`},description:``},controlsId:{required:!1,tsType:{name:`string`},description:``},activeDescendantId:{required:!1,tsType:{name:`string`},description:`Id of the active suggestion`},autocomplete:{required:!1,tsType:{name:`AutocompleteProps`},description:``},useGlobalHeader:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})))()}var C,w,ae,T;function E(){return(E=t((()=>{C=`_searchbar_1lexx_1`,w=`_searchbarExpanded_1lexx_14`,ae=`_searchbarLocal_1lexx_22`,T={searchbar:C,searchbarExpanded:w,searchbarLocal:ae}})))()}var D,O,k;function oe(){return(oe=t((()=>{D=e(a(),1),E(),O=f(),k=({className:e,children:t,expanded:n=!1,onBlurCapture:r,autocomplete:i=!1,useGlobalHeader:a=!1})=>{let o=(0,D.default)(T.searchbar,e,n&&T.searchbarExpanded,a&&T.searchbarLocal);return(0,O.jsx)(`div`,{className:o,"data-autocomplete":i,onBlurCapture:r,children:t})},k.__docgenInfo={description:``,methods:[],displayName:`SearchbarBase`,props:{className:{required:!1,tsType:{name:`string`},description:``},children:{required:!0,tsType:{name:`ReactNode`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},autocomplete:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},onBlurCapture:{required:!1,tsType:{name:`ReactFocusEventHandler`,raw:`React.FocusEventHandler<HTMLDivElement>`,elements:[{name:`HTMLDivElement`}]},description:``},useGlobalHeader:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})))()}var se,A,j,M,N,P;function F(){return(F=t((()=>{se=`_field_uxhly_1`,A=`_icon_uxhly_10`,j=`_input_uxhly_17`,M=`_clear_uxhly_45`,N=`_dismiss_uxhly_62`,P={field:se,icon:A,input:j,clear:M,dismiss:N}})))()}var I,L,R,z;function B(){return(B=t((()=>{m(),s(),I=e(a(),1),L=i(),p(),r(),c(),te(),F(),R=f(),z=({className:e,expanded:t,name:n=`q`,value:r,placeholder:i,closeButtonAltText:a,clearButtonAltText:s,onFocus:c,onBlur:f,onChange:p,onClear:m,onClose:te,onEnter:re,tabIndex:ie,controlsId:h,activeDescendantId:g})=>{let _=(0,L.useRef)(null),v=ne(d().languageCode);return(0,R.jsxs)(`div`,{className:(0,I.default)(P.field,e),children:[(0,R.jsx)(`input`,{ref:_,onFocus:c,onBlur:f,name:n,value:r,onChange:p,placeholder:i??v.search,className:P.input,onKeyUp:e=>{e.key===`Escape`&&_.current?.blur(),e.key===`Enter`&&(_.current?.blur(),re?.())},type:`text`,autoComplete:`off`,autoCapitalize:`off`,enterKeyHint:`search`,spellCheck:!1,"aria-autocomplete":`list`,tabIndex:ie??0,"aria-expanded":t,"data-testid":`searchbar-input`,"aria-controls":h,"aria-activedescendant":g,role:`combobox`}),(0,R.jsx)(l,{svgElement:ee,className:P.icon}),r&&(0,R.jsx)(u,{rounded:!0,size:`xs`,variant:`tinted`,className:P.clear,onClick:m,"data-testid":`search-button-clear`,"aria-label":s??v.clearSearch,children:(0,R.jsx)(o,{"aria-hidden":!0})})||t&&(0,R.jsx)(u,{size:`sm`,variant:`ghost`,className:P.dismiss,onClick:te,"data-testid":`search-button-close`,"aria-label":a??v.closeSearch,children:(0,R.jsx)(o,{"aria-hidden":!0})})]})},z.__docgenInfo={description:``,methods:[],displayName:`SearchbarField`,props:{name:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'q'`,computed:!1}},value:{required:!1,tsType:{name:`string`},description:``},className:{required:!1,tsType:{name:`string`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``},closeButtonAltText:{required:!1,tsType:{name:`string`},description:``},clearButtonAltText:{required:!1,tsType:{name:`string`},description:``},placeholder:{required:!1,tsType:{name:`string`},description:``},onFocus:{required:!1,tsType:{name:`FocusEventHandler`},description:``},onBlur:{required:!1,tsType:{name:`FocusEventHandler`},description:``},onChange:{required:!1,tsType:{name:`ChangeEventHandler`},description:``},onClear:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onClose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onEnter:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},tabIndex:{required:!1,tsType:{name:`number`},description:``},controlsId:{required:!1,tsType:{name:`string`},description:``},activeDescendantId:{required:!1,tsType:{name:`string`},description:`Id of the active suggestion`}}}})))()}var ce=n({ControlledState:()=>$,Default:()=>q,Expanded:()=>Q,GlobalSearch:()=>J,InboxScopes:()=>X,InboxScopesExpanded:()=>Z,InboxSearch:()=>Y,__namedExportsOrder:()=>ue,default:()=>le}),V,H,U,W,G,K,le,q,J,Y,X,Z,Q,$,ue;function de(){return(de=t((()=>{V=i(),S(),_(),H=f(),{expect:U,userEvent:W,waitFor:G,within:K}=__STORYBOOK_MODULE_TEST__,le={title:`Layout/Searchbar`,component:x,tags:[`experimental`],parameters:{},args:{placeholder:`Search`,name:`search`,expanded:!0}},q={args:{expanded:!1}},J=()=>(0,H.jsx)(x,{name:`search`,placeholder:`Søk i Altinn`}),Y=()=>(0,H.jsx)(x,{name:`search`,placeholder:`Søk i innboksen`}),X=e=>{let[t,n]=(0,V.useState)(e.value||``),[r,i]=(0,V.useState)(e.expanded||!1),a=e=>{n(e.target.value)},o=()=>{n(``)},s={items:[...[{id:`inbox`,label:t?()=>(0,H.jsxs)(`span`,{children:[(0,H.jsx)(`mark`,{children:t}),` i innboksen`]}):`Alt i innboksen`},{id:`global`,label:t?()=>(0,H.jsxs)(`span`,{children:[(0,H.jsx)(`mark`,{children:t}),` i hele Altinn`]}):`Alt i hele Altinn`}].map(e=>({...e,groupId:`1`,ariaLabel:`Søk etter ${t} i ${e.label}`,type:`scope`}))].map(e=>({...e,onClick:()=>{console.info(`clicked`,JSON.stringify(e))}}))};return(0,H.jsx)(x,{...e,name:`search`,placeholder:`Søk i innboksen`,autocomplete:s,value:t,onChange:a,onClear:o,expanded:r,onFocus:()=>i(!0),onClose:()=>{i(!1)}})},Z=()=>(0,H.jsx)(v,{style:{minHeight:`176px`},children:(0,H.jsx)(X,{name:`search`,expanded:!0,value:`skatt`})}),Q={args:{placeholder:`Søk i innboks`,expanded:!0,autocomplete:{groups:{2:{title:`2 treff i innboks`}},items:[{as:`a`,role:`scope`,title:`alt i innboksen`,id:`1a`,groupId:`1`,href:`#`,label:`Alt i innboks`,badge:{label:`2`}},{role:`scope`,title:`alt i Altinn`,id:`1b`,groupId:`1`,href:`#`,label:`Alt i hele Altinn`,badge:{label:`2`}},{id:`d1`,role:`dialog`,groupId:`2`,href:`#`,title:`Skattemelding 2024`},{id:`d2`,role:`dialog`,groupId:`2`,href:`#`,title:`Skattemelding 2025`}]}}},$=e=>{let[t,n]=(0,V.useState)(``),[r,i]=(0,V.useState)(!1),a=e=>{n(e.target.value)},o=()=>{n(``)},s=[{id:`inbox`,label:t?()=>(0,H.jsxs)(`span`,{children:[(0,H.jsx)(`mark`,{children:t}),` i innboksen`]}):`Alt i innboksen`},{id:`global`,label:t?()=>(0,H.jsxs)(`span`,{children:[(0,H.jsx)(`mark`,{children:t}),` i hele Altinn`]}):`Alt i hele Altinn`}].map(e=>({...e,groupId:`1`,type:`scope`})),c=t?[{id:`d1`,type:`dialog`,title:`Skattemelding 2024`,onClick:()=>alert(`skatt24`)},{id:`d2`,type:`dialog`,title:`Skattemelding 2025`,onClick:()=>alert(`skatt24`)}].filter(e=>e.title.toLowerCase().includes((t??``).toLowerCase())).map(e=>({...e,type:`dialog`,groupId:`2`})):[],l=[...s,...c].map((e,t)=>({...e,onClick:()=>{console.info(`clicked item at index:`+t,JSON.stringify(e))}})),u={groups:{2:{title:`${c.length} treff i innboksen`}},items:l};return(0,H.jsx)(x,{...e,autocomplete:u,value:t,onChange:a,onClear:o,expanded:r,onFocus:()=>i(!0),onClose:()=>{i(!1)}})},$.play=async({canvasElement:e})=>{let t=K(e),n=W.setup(),r=t.getByRole(`combobox`);await n.type(r,`skatt`),await G(()=>U(r).toHaveAttribute(`aria-expanded`,`true`));let i=t.getByRole(`listbox`);U(r).toHaveAttribute(`aria-controls`,i.id);let a=K(i).getAllByRole(`option`);U(a.length).toBeGreaterThanOrEqual(1),U(e.querySelectorAll(`[role="menuitem"], [role="menu"]`)).toHaveLength(0),await n.click(t.getByLabelText(`Skattemelding 2024`)),await G(()=>U(r).toHaveAttribute(`aria-expanded`,`false`)),await n.click(t.getByTestId(`search-button-clear`)),U(r).toHaveValue(``),await n.type(r,`skatt`),await G(()=>U(r).toHaveAttribute(`aria-expanded`,`true`)),await n.keyboard(`{ArrowDown}{ArrowDown}`),await G(()=>{let t=e.querySelector(`[data-active="true"]`);U(t).toBeTruthy(),U(r).toHaveAttribute(`aria-activedescendant`,t?.id)}),await n.keyboard(`{Enter}`),await G(()=>U(r).toHaveAttribute(`aria-expanded`,`false`))},J.__docgenInfo={description:``,methods:[],displayName:`GlobalSearch`},Y.__docgenInfo={description:``,methods:[],displayName:`InboxSearch`},X.__docgenInfo={description:``,methods:[],displayName:`InboxScopes`,props:{name:{required:!0,tsType:{name:`string`},description:``},value:{required:!1,tsType:{name:`string`},description:``},className:{required:!1,tsType:{name:`string`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``},closeButtonAltText:{required:!1,tsType:{name:`string`},description:``},clearButtonAltText:{required:!1,tsType:{name:`string`},description:``},placeholder:{required:!1,tsType:{name:`string`},description:``},onFocus:{required:!1,tsType:{name:`FocusEventHandler`},description:``},onBlur:{required:!1,tsType:{name:`FocusEventHandler`},description:``},onChange:{required:!1,tsType:{name:`ChangeEventHandler`},description:``},onClear:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onClose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onEnter:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},tabIndex:{required:!1,tsType:{name:`number`},description:``},controlsId:{required:!1,tsType:{name:`string`},description:``},activeDescendantId:{required:!1,tsType:{name:`string`},description:`Id of the active suggestion`},autocomplete:{required:!1,tsType:{name:`AutocompleteProps`},description:``},useGlobalHeader:{required:!1,tsType:{name:`boolean`},description:``}}},Z.__docgenInfo={description:``,methods:[],displayName:`InboxScopesExpanded`},$.__docgenInfo={description:``,methods:[{name:`play`,docblock:null,modifiers:[`static`],params:[{name:`{ canvasElement }: { canvasElement: HTMLElement }`,optional:!1,type:{name:`signature`,type:`object`,raw:`{ canvasElement: HTMLElement }`,signature:{properties:[{key:`canvasElement`,value:{name:`HTMLElement`,required:!0}}]}}}],returns:null}],displayName:`ControlledState`,props:{name:{required:!0,tsType:{name:`string`},description:``},value:{required:!1,tsType:{name:`string`},description:``},className:{required:!1,tsType:{name:`string`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``},closeButtonAltText:{required:!1,tsType:{name:`string`},description:``},clearButtonAltText:{required:!1,tsType:{name:`string`},description:``},placeholder:{required:!1,tsType:{name:`string`},description:``},onFocus:{required:!1,tsType:{name:`FocusEventHandler`},description:``},onBlur:{required:!1,tsType:{name:`FocusEventHandler`},description:``},onChange:{required:!1,tsType:{name:`ChangeEventHandler`},description:``},onClear:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onClose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onEnter:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},tabIndex:{required:!1,tsType:{name:`number`},description:``},controlsId:{required:!1,tsType:{name:`string`},description:``},activeDescendantId:{required:!1,tsType:{name:`string`},description:`Id of the active suggestion`},autocomplete:{required:!1,tsType:{name:`AutocompleteProps`},description:``},useGlobalHeader:{required:!1,tsType:{name:`boolean`},description:``}}},ue=[`Default`,`GlobalSearch`,`InboxSearch`,`InboxScopes`,`InboxScopesExpanded`,`Expanded`,`ControlledState`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: false
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`() => {
  return <Searchbar name="search" placeholder="Søk i Altinn" />;
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`() => {
  return <Searchbar name="search" placeholder="Søk i innboksen" />;
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`(args: SearchbarProps) => {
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`() => {
  return <Section style={{
    minHeight: '176px'
  }}>
      <InboxScopes name="search" expanded value="skatt" />
    </Section>;
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`(args: SearchbarProps) => {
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
}`,...$.parameters?.docs?.source}}}})))()}export{de as a,ce as i,Z as n,Y as r,J as t};