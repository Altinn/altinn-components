import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,on as r}from"./iframe-DOKdghws.js";import{n as i,t as a}from"./Bell-Buo9FUNs.js";import{n as o,t as s}from"./useSettings-Lo0sMT-A.js";import{n as c,t as l}from"./Handshake-mFJ15lY9.js";import{n as u,t as d}from"./Hashtag-oItIEbsL.js";import{n as f,t as p}from"./Heart-c3wLB-_8.js";import{n as m,t as h}from"./HeartFill-E7lINRyq.js";import{a as g,i as _,n as v,o as y,r as b,t as x}from"./Paperplane-CGMZw4qz.js";import{i as S,n as C,r as w,t as T}from"./useAccountList-D_qPcuQE.js";import{n as E,t as D}from"./Plus-CYPJMd4u.js";import{n as ee,t as O}from"./AccountListItemDetails-BSQchr3j.js";import{i as te,n as ne,r as k,t as A}from"./accountList-BjY-wqvm.js";import{n as re,t as ie}from"./Switch-DpA3X7-s.js";import{n as ae,t as oe}from"./Heading-CnKffSVk.js";import{c as se,n as ce,r as le,s as ue,t as de,u as fe}from"./SettingsModal.stories-CPGkcmOX.js";import{n as pe,t as j}from"./Layout-DPJ_nd9F.js";import{n as me,t as he}from"./Toolbar-BkKOjE8C.js";import{n as ge,t as _e}from"./PageBase-BeiHCcS9.js";import{o as M,s as ve}from"./getAccount-Cs-Xebrd.js";import{n as N,t as ye}from"./useProfile-BlGy4gNM.js";var be=t({AccountCompanySettings:()=>G,AccountSelector:()=>H,AccountSettings:()=>U,AccountUserSettings:()=>W,CollapsiblePage:()=>V,CompanyDetails:()=>J,ControlledPage:()=>B,Default:()=>R,Loading:()=>z,PersonDetails:()=>Y,UserDetails:()=>X,Virtualized:()=>Z,__namedExportsOrder:()=>Q,default:()=>I}),P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),c(),u(),m(),f(),y(),S(),_(),v(),E(),P=n(),ye(),ne(),ve(),T(),s(),fe(),te(),ee(),ae(),pe(),ge(),re(),me(),F=r(),I={title:`Account/AccountList`,component:k,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:A},L=({id:e,name:t,isCurrentEndUser:n,favourite:r=!1,onToggleFavourite:i,onModal:a})=>({id:e+`-menu`,items:[{id:`inbox`,groupId:`apps`,icon:w,title:`Gå til Innboks`},{id:`admin`,groupId:`apps`,icon:l,title:`Tilgangsstyring`},{id:`fav`,groupId:`context`,icon:r?h:p,title:r?`Fjern fra favoritter`:`Legg til favoritter`,onClick:()=>i?.(e)},{id:`new-group`,groupId:`new`,icon:D,title:`Ny gruppe`,onClick:()=>a?.(e,`groups`)}],groups:{apps:{title:t},context:{hidden:n},group:{hidden:n},new:{hidden:n}}}),R=({includeGroups:e=!1})=>{let{toolbar:t,items:n,groups:r,onToggle:i,onToggleFavourite:a}=C({accounts:M,includeGroups:e}),o=t?.search?.value?.toString().toLowerCase()||``,s=n?.map(e=>({...e,highlightWords:o?[o]:void 0,onClick:()=>i(e.id),onToggleFavourite:()=>a(e.id)}));return(0,F.jsx)(j,{theme:`settings`,children:(0,F.jsx)(k,{groups:r,items:s})})},z=()=>{let{items:e}=C({accounts:M}),t=e?.map(e=>({...e,groupId:`loading`,interactive:!1,loading:!0}))?.slice(0,3);return(0,F.jsx)(j,{theme:`settings`,children:(0,F.jsx)(k,{items:t,groups:{loading:{title:`Laster aktører ...`}}})})},B=({layout:e={theme:`settings`},title:t=`Controlled`,includeGroups:n=!1,collapsible:r=!1,contextMenu:i=!1,variant:a=`default`,virtualized:o=!1,query:s})=>{let{toolbar:c,items:l,groups:u,expandedId:d,onToggle:f,onToggleFavourite:p,onSettingsChange:m}=C({accounts:M,includeGroups:n}),[h,g]=(0,P.useState)({}),_=(e,t)=>{g({id:e,type:t})},v=()=>g({}),y=h?.id,b=y&&l?.find(e=>e.id===h.id),x=e=>{let{type:t,checked:n,name:r,value:i}=e.target;t===`checkbox`?y&&m(y,{[r]:n}):y&&m(y,{[r]:i})},S=s?.q||c?.search?.value?.toString().toLowerCase()||``,w=c?.results,T=c?.active?w?.groups:u,E=c?.active?w?.items:l,D=(S&&E?.filter(e=>S&&e.title?.toLowerCase().includes(S)?!0:!S)||E)?.map(e=>r&&d===e.id?{...e,collapsible:r,expanded:!0,as:`button`,onClick:()=>f(e.id),highlightWords:S?.split(` `),children:(0,F.jsx)(K,{...e,onToggleFavourite:p,onModal:_})}:{...e,as:`button`,variant:a,highlightWords:S?.split(` `),collapsible:r,onClick:()=>f(e.id),onToggleFavourite:()=>p(e.id),contextMenu:i&&L({...e,onModal:_})});return(0,F.jsx)(j,{...e,children:(0,F.jsxs)(_e,{children:[(0,F.jsx)(oe,{size:`xl`,as:`h1`,children:t}),(0,F.jsx)(he,{...c,children:(0,F.jsx)(ie,{label:`Vis slettede`,size:`sm`})}),(0,F.jsx)(k,{virtualized:o,groups:T,items:D}),y&&h?.type===`phone`&&(0,F.jsx)(se,{open:!0,onClose:v}),y&&h?.type===`email`&&(0,F.jsx)(ue,{open:!0,onClose:v}),y&&h?.type===`address`&&(0,F.jsx)(le,{open:!0,onClose:v}),b&&y&&h?.type===`groups`&&(0,F.jsx)(ce,{open:!0,onClose:v,icon:b?.icon,title:b?.title,description:b?.description,items:l?.filter(e=>e.type===`group`)}),b&&y&&h?.type===`notifications`&&(0,F.jsx)(de,{open:!0,onClose:v,icon:b?.icon,title:b?.title,description:b?.description,phone:b?.phone,email:b?.email,smsAlerts:b?.smsAlerts,emailAlerts:b?.emailAlerts,onChange:x})]})})},V=()=>(0,F.jsx)(B,{title:`Collapsible`,collapsible:!0,contextMenu:!0}),H=()=>{let{layout:e}=N({pageId:`accounts`});return(0,F.jsx)(B,{layout:{...e,breadcrumbs:void 0,theme:`default`,color:`neutral`,sidebar:{hidden:!0}},title:`Hvem vil du representere?`,variant:`subtle`,collapsible:!1,contextMenu:!0})},U=()=>{let{layout:e}=N({pageId:`accounts`});return(0,F.jsx)(B,{layout:e,title:`Aktørinnstillinger`,collapsible:!0,contextMenu:!0})},W=()=>(0,F.jsx)(B,{query:{q:`mathias`},title:`Aktørinnstillinger`,collapsible:!0,contextMenu:!0}),G=()=>(0,F.jsx)(B,{query:{q:`brann bataljonen`},title:`Aktørinnstillinger`,collapsible:!0,contextMenu:!0}),K=e=>e.isCurrentEndUser?(0,F.jsx)(X,{...e}):e.type===`company`?(0,F.jsx)(J,{...e}):(0,F.jsx)(Y,{...e}),q=({smsAlerts:e=!0,emailAlerts:t=!1,email:n=`dirk@digdir.no`,phone:r=`92020222`})=>{let i=e&&t?{label:`SMS og E-post`}:e?{label:`SMS`}:t?{label:`E-post`}:{variant:`text`,label:`Legg til`};return{id:`notifications`,title:e||t?`Varslinger er på`:`Ingen varslinger`,value:e&&t?[n,r].join(`, `):e?r:t&&n,badge:i}},J=({id:e,parentId:t,uniqueId:n=`XXXXXXXXX`,title:r,description:i,icon:s,onChange:c,onModal:u,...f})=>{let{items:p}=o({accounts:M}),m=q({id:e,...f}),h=[{id:`1`,icon:l,title:`Rolle og tilganger`,value:`Ektefelle`,badge:{label:`2 tilganger`},linkIcon:!0,as:`button`},{id:`2a`,title:`Varslinger på SMS`,icon:a,linkIcon:!0,onClick:()=>u?.(e,`notifications`),as:`button`},{id:`2b`,title:`Varslinger på e-post`,icon:a,linkIcon:!0,onClick:()=>u?.(e,`notifications`),as:`button`},{...m,id:`2`,icon:a,linkIcon:!0,onClick:()=>u?.(e,`notifications`),as:`button`},{id:`3`,icon:d,title:`Organisasjonsnummer`,value:`XXX YYY ZZZ`}],g=[{label:`Gå til innboks`},{label:`Tilgangsstyring`}],_=p?.find(e=>`id`in e&&e.id===t)||{id:e,icon:s,title:r,uniqueId:n},v=p?.filter(e=>`parentId`in e&&e.parentId===_.id)?.map(t=>({avatar:t?.icon,title:t?.title,description:`XXX XXX XXX`,selected:t.id===e,href:`#`})),y=v&&[{avatar:_.icon,title:_.title,description:`YYY YYY YYY`,href:`#`,selected:_.id===e,items:v}];return(0,F.jsx)(O,{color:`company`,organization:y,buttons:g,settings:h})},Y=({id:e,uniqueId:t=`XXXXXX YYYYYY`,isCurrentEndUser:n,address:r,onModal:i,...o})=>{let s=q({id:e,...o}),c=[{id:`1`,icon:l,title:`Rolle og tilganger`,value:`Ektefelle`,badge:{label:`2 tilganger`},linkIcon:!0,as:`button`},{...s,id:`2`,icon:a,linkIcon:!0,onClick:()=>i?.(e,`notifications`),as:`button`},{id:`3`,icon:d,title:`Fødselsnummer`,value:t}];return(0,F.jsx)(O,{color:`person`,buttons:[{label:`Gå til innboks`},{label:`Tilgangsstyring`}],settings:c})},X=({id:e=`user`,phone:t=`99009900`,address:n=`Strømsveien 102, 0162 Oslo`,email:r=`dirk@digdir.no`,onModal:i})=>(0,F.jsx)(O,{color:`person`,buttons:[{label:`Gå til innboks`},{label:`Tilgangsstyring`}],settings:[{id:`1`,icon:b,title:`Mobiltelefon`,value:t,badge:{label:`Endre`,variant:`text`},onClick:()=>i?.(e,`phone`),linkIcon:!0,as:`button`},{id:`2`,icon:x,title:`E-postadresse`,value:r,badge:{label:`Endre e-post`,variant:`text`},onClick:()=>i?.(e,`email`),linkIcon:!0,as:`button`},{id:`3`,icon:g,title:`Adresse`,value:n,badge:{label:`Endre adresse`,variant:`text`},onClick:()=>i?.(e,`address`),linkIcon:!0,as:`button`}]}),Z=()=>(0,F.jsx)(B,{virtualized:!0,includeGroups:!0,collapsible:!0,contextMenu:!0}),R.__docgenInfo={description:``,methods:[],displayName:`Default`,props:{accountId:{required:!1,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:``},accounts:{required:!1,tsType:{name:`Array`,elements:[{name:`AccountDataProps`}],raw:`AccountDataProps[]`},description:``},includeGroups:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},companyCount:{required:!1,tsType:{name:`number`},description:``}}},z.__docgenInfo={description:``,methods:[],displayName:`Loading`},B.__docgenInfo={description:``,methods:[],displayName:`ControlledPage`,props:{layout:{required:!1,tsType:{name:`LayoutProps`},description:``,defaultValue:{value:`{ theme: 'settings' }`,computed:!1}},title:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Controlled'`,computed:!1}},includeGroups:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},contextMenu:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},collapsible:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},color:{required:!1,tsType:{name:`literal`,value:`'neutral'`},description:``},variant:{required:!1,tsType:{name:`union`,raw:`'subtle' | 'tinted' | 'default'`,elements:[{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'tinted'`},{name:`literal`,value:`'default'`}]},description:``,defaultValue:{value:`'default'`,computed:!1}},virtualized:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},query:{required:!1,tsType:{name:`ControlledPageQuery`},description:``}}},V.__docgenInfo={description:``,methods:[],displayName:`CollapsiblePage`},H.__docgenInfo={description:``,methods:[],displayName:`AccountSelector`},U.__docgenInfo={description:``,methods:[],displayName:`AccountSettings`},W.__docgenInfo={description:``,methods:[],displayName:`AccountUserSettings`},G.__docgenInfo={description:``,methods:[],displayName:`AccountCompanySettings`},J.__docgenInfo={description:``,methods:[],displayName:`CompanyDetails`,props:{ref:{required:!1,tsType:{name:`ReactRef`,raw:`React.Ref<HTMLElement>`,elements:[{name:`HTMLElement`}]},description:``},interactive:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is interactive and has a hover state.`},as:{required:!1,tsType:{name:`ElementType`},description:`The element type to render as.`},tabIndex:{required:!1,tsType:{name:`number`},description:`The tab index of the list item.`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:`The color of the list item.`},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'tinted' | string`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'tinted'`},{name:`string`}]},description:`The variant of the list item.`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`The size of the list item.`},shadow:{required:!1,tsType:{name:`union`,raw:`'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'none'`},{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`Shadow size.`},border:{required:!1,tsType:{name:`union`,raw:`'none' | 'solid' | 'dotted'`,elements:[{name:`literal`,value:`'none'`},{name:`literal`,value:`'solid'`},{name:`literal`,value:`'dotted'`}]},description:`Border style.`},className:{required:!1,tsType:{name:`string`},description:`Additional class names for the list item.`},loading:{required:!1,tsType:{name:`boolean`},description:`If true, the list item shows a loading state.`},disabled:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is disabled.`},hidden:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is hidden.`},active:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is active.`},selected:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is selected.`},expanded:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is expanded.`},onMouseEnter:{required:!1,tsType:{name:`HTMLProps['onMouseEnter']`,raw:`HTMLProps<HTMLDivElement>['onMouseEnter']`},description:`Mouse enter event handler.`},children:{required:!1,tsType:{name:`ReactNode`},description:`The children elements of the list item.`},id:{required:!0,tsType:{name:`string`},description:`Id of list item.`},href:{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onKeyPress:{required:!1,tsType:{name:`KeyboardEventHandler`},description:``},ariaLabel:{required:!1,tsType:{name:`ListItemHeaderProps['ariaLabel']`,raw:`ListItemHeaderProps['ariaLabel']`},description:`Used as decerning text for the ListItem without title, defaults to title`},collapsible:{required:!1,tsType:{name:`boolean`},description:`Collapsible item`},ariaControlsId:{required:!1,tsType:{name:`string`},description:``},highlightWords:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Highlight words, ie. search terms`},select:{required:!1,tsType:{name:`Omit`,elements:[{name:`intersection`,raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
} & Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
}`,signature:{properties:[{key:`inputSize`,value:{name:`DsInputProps['size']`,raw:`DsInputProps['size']`,required:!1},description:`Width of input in count of characters`},{key:`size`,value:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`}],required:!1},description:`Change size of input, according to predefined field sizes`},{key:`color`,value:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}],required:!1}},{key:`ref`,value:{name:`Ref`,elements:[{name:`HTMLInputElement`}],raw:`Ref<HTMLInputElement>`,required:!1}}]}},{name:`Omit`,elements:[{name:`DsInputProps`},{name:`union`,raw:`'data-size' | 'data-color' | 'size'`,elements:[{name:`literal`,value:`'data-size'`},{name:`literal`,value:`'data-color'`},{name:`literal`,value:`'size'`}]}],raw:`Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`}]},{name:`literal`,value:`'size'`}],raw:`Omit<InputProps, 'size'>`},description:`Select controls`},linkIcon:{required:!1,tsType:{name:`ListItemHeaderProps['linkIcon']`,raw:`ListItemHeaderProps['linkIcon']`},description:`Whether to display the item with a link icon`},title:{required:!1,tsType:{name:`string`},description:`Title`},description:{required:!1,tsType:{name:`ListItemHeaderProps['description']`,raw:`ListItemHeaderProps['description']`},description:`Description`},icon:{required:!1,tsType:{name:`ListItemHeaderProps['icon']`,raw:`ListItemHeaderProps['icon']`},description:`List item icon`},badge:{required:!1,tsType:{name:`union`,raw:`BadgeProps | ReactNode`,elements:[{name:`BadgeProps`},{name:`ReactNode`}]},description:`Optional badge`},controls:{required:!1,tsType:{name:`ReactNode`},description:`Custom controls`},label:{required:!1,tsType:{name:`string`},description:`Custom label`},containerAs:{required:!1,tsType:{name:`ListItemBaseProps['as']`,raw:`ListItemBaseProps['as']`},description:`Element type for the container (overrides 'as' for container only)`},type:{required:!0,tsType:{name:`union`,raw:`'person' | 'company' | 'group'`,elements:[{name:`literal`,value:`'person'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'group'`}]},description:``},isCurrentEndUser:{required:!1,tsType:{name:`boolean`},description:``},isDeleted:{required:!1,tsType:{name:`boolean`},description:``},favourite:{required:!1,tsType:{name:`boolean`},description:``},isPreselectedParty:{required:!1,tsType:{name:`boolean`},description:``},favouriteLabel:{required:!1,tsType:{name:`string`},description:``},onToggleFavourite:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(id: string) => void`,signature:{arguments:[{type:{name:`string`},name:`id`}],return:{name:`void`}}},description:``},accountLabel:{required:!1,tsType:{name:`string`},description:``},contextMenu:{required:!1,tsType:{name:`ContextMenuProps`},description:``},name:{required:!0,tsType:{name:`string`},description:``},groupId:{required:!1,tsType:{name:`string`},description:``},uniqueId:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'XXXXXXXXX'`,computed:!1}},parentName:{required:!1,tsType:{name:`string`},description:``},parentId:{required:!1,tsType:{name:`string`},description:``},accountIds:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``},isParent:{required:!1,tsType:{name:`boolean`},description:``},smsAlerts:{required:!1,tsType:{name:`boolean`},description:``},emailAlerts:{required:!1,tsType:{name:`boolean`},description:``},email:{required:!1,tsType:{name:`string`},description:``},phone:{required:!1,tsType:{name:`string`},description:``},address:{required:!1,tsType:{name:`string`},description:``},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(e: ChangeEvent<HTMLInputElement>) => void`,signature:{arguments:[{type:{name:`ChangeEvent`,elements:[{name:`HTMLInputElement`}],raw:`ChangeEvent<HTMLInputElement>`},name:`e`}],return:{name:`void`}}},description:``},onModal:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(id: string, type: string) => void`,signature:{arguments:[{type:{name:`string`},name:`id`},{type:{name:`string`},name:`type`}],return:{name:`void`}}},description:``}}},Y.__docgenInfo={description:``,methods:[],displayName:`PersonDetails`,props:{ref:{required:!1,tsType:{name:`ReactRef`,raw:`React.Ref<HTMLElement>`,elements:[{name:`HTMLElement`}]},description:``},interactive:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is interactive and has a hover state.`},as:{required:!1,tsType:{name:`ElementType`},description:`The element type to render as.`},tabIndex:{required:!1,tsType:{name:`number`},description:`The tab index of the list item.`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:`The color of the list item.`},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'tinted' | string`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'tinted'`},{name:`string`}]},description:`The variant of the list item.`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`The size of the list item.`},shadow:{required:!1,tsType:{name:`union`,raw:`'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'none'`},{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`Shadow size.`},border:{required:!1,tsType:{name:`union`,raw:`'none' | 'solid' | 'dotted'`,elements:[{name:`literal`,value:`'none'`},{name:`literal`,value:`'solid'`},{name:`literal`,value:`'dotted'`}]},description:`Border style.`},className:{required:!1,tsType:{name:`string`},description:`Additional class names for the list item.`},loading:{required:!1,tsType:{name:`boolean`},description:`If true, the list item shows a loading state.`},disabled:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is disabled.`},hidden:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is hidden.`},active:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is active.`},selected:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is selected.`},expanded:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is expanded.`},onMouseEnter:{required:!1,tsType:{name:`HTMLProps['onMouseEnter']`,raw:`HTMLProps<HTMLDivElement>['onMouseEnter']`},description:`Mouse enter event handler.`},children:{required:!1,tsType:{name:`ReactNode`},description:`The children elements of the list item.`},id:{required:!0,tsType:{name:`string`},description:`Id of list item.`},href:{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onKeyPress:{required:!1,tsType:{name:`KeyboardEventHandler`},description:``},ariaLabel:{required:!1,tsType:{name:`ListItemHeaderProps['ariaLabel']`,raw:`ListItemHeaderProps['ariaLabel']`},description:`Used as decerning text for the ListItem without title, defaults to title`},collapsible:{required:!1,tsType:{name:`boolean`},description:`Collapsible item`},ariaControlsId:{required:!1,tsType:{name:`string`},description:``},highlightWords:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Highlight words, ie. search terms`},select:{required:!1,tsType:{name:`Omit`,elements:[{name:`intersection`,raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
} & Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
}`,signature:{properties:[{key:`inputSize`,value:{name:`DsInputProps['size']`,raw:`DsInputProps['size']`,required:!1},description:`Width of input in count of characters`},{key:`size`,value:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`}],required:!1},description:`Change size of input, according to predefined field sizes`},{key:`color`,value:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}],required:!1}},{key:`ref`,value:{name:`Ref`,elements:[{name:`HTMLInputElement`}],raw:`Ref<HTMLInputElement>`,required:!1}}]}},{name:`Omit`,elements:[{name:`DsInputProps`},{name:`union`,raw:`'data-size' | 'data-color' | 'size'`,elements:[{name:`literal`,value:`'data-size'`},{name:`literal`,value:`'data-color'`},{name:`literal`,value:`'size'`}]}],raw:`Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`}]},{name:`literal`,value:`'size'`}],raw:`Omit<InputProps, 'size'>`},description:`Select controls`},linkIcon:{required:!1,tsType:{name:`ListItemHeaderProps['linkIcon']`,raw:`ListItemHeaderProps['linkIcon']`},description:`Whether to display the item with a link icon`},title:{required:!1,tsType:{name:`string`},description:`Title`},description:{required:!1,tsType:{name:`ListItemHeaderProps['description']`,raw:`ListItemHeaderProps['description']`},description:`Description`},icon:{required:!1,tsType:{name:`ListItemHeaderProps['icon']`,raw:`ListItemHeaderProps['icon']`},description:`List item icon`},badge:{required:!1,tsType:{name:`union`,raw:`BadgeProps | ReactNode`,elements:[{name:`BadgeProps`},{name:`ReactNode`}]},description:`Optional badge`},controls:{required:!1,tsType:{name:`ReactNode`},description:`Custom controls`},label:{required:!1,tsType:{name:`string`},description:`Custom label`},containerAs:{required:!1,tsType:{name:`ListItemBaseProps['as']`,raw:`ListItemBaseProps['as']`},description:`Element type for the container (overrides 'as' for container only)`},type:{required:!0,tsType:{name:`union`,raw:`'person' | 'company' | 'group'`,elements:[{name:`literal`,value:`'person'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'group'`}]},description:``},isCurrentEndUser:{required:!1,tsType:{name:`boolean`},description:``},isDeleted:{required:!1,tsType:{name:`boolean`},description:``},favourite:{required:!1,tsType:{name:`boolean`},description:``},isPreselectedParty:{required:!1,tsType:{name:`boolean`},description:``},favouriteLabel:{required:!1,tsType:{name:`string`},description:``},onToggleFavourite:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(id: string) => void`,signature:{arguments:[{type:{name:`string`},name:`id`}],return:{name:`void`}}},description:``},accountLabel:{required:!1,tsType:{name:`string`},description:``},contextMenu:{required:!1,tsType:{name:`ContextMenuProps`},description:``},name:{required:!0,tsType:{name:`string`},description:``},groupId:{required:!1,tsType:{name:`string`},description:``},uniqueId:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'XXXXXX YYYYYY'`,computed:!1}},parentName:{required:!1,tsType:{name:`string`},description:``},parentId:{required:!1,tsType:{name:`string`},description:``},accountIds:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``},isParent:{required:!1,tsType:{name:`boolean`},description:``},smsAlerts:{required:!1,tsType:{name:`boolean`},description:``},emailAlerts:{required:!1,tsType:{name:`boolean`},description:``},email:{required:!1,tsType:{name:`string`},description:``},phone:{required:!1,tsType:{name:`string`},description:``},address:{required:!1,tsType:{name:`string`},description:``},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(e: ChangeEvent<HTMLInputElement>) => void`,signature:{arguments:[{type:{name:`ChangeEvent`,elements:[{name:`HTMLInputElement`}],raw:`ChangeEvent<HTMLInputElement>`},name:`e`}],return:{name:`void`}}},description:``},onModal:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(id: string, type: string) => void`,signature:{arguments:[{type:{name:`string`},name:`id`},{type:{name:`string`},name:`type`}],return:{name:`void`}}},description:``}}},X.__docgenInfo={description:``,methods:[],displayName:`UserDetails`,props:{ref:{required:!1,tsType:{name:`ReactRef`,raw:`React.Ref<HTMLElement>`,elements:[{name:`HTMLElement`}]},description:``},interactive:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is interactive and has a hover state.`},as:{required:!1,tsType:{name:`ElementType`},description:`The element type to render as.`},tabIndex:{required:!1,tsType:{name:`number`},description:`The tab index of the list item.`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:`The color of the list item.`},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'tinted' | string`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'tinted'`},{name:`string`}]},description:`The variant of the list item.`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`The size of the list item.`},shadow:{required:!1,tsType:{name:`union`,raw:`'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'none'`},{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`Shadow size.`},border:{required:!1,tsType:{name:`union`,raw:`'none' | 'solid' | 'dotted'`,elements:[{name:`literal`,value:`'none'`},{name:`literal`,value:`'solid'`},{name:`literal`,value:`'dotted'`}]},description:`Border style.`},className:{required:!1,tsType:{name:`string`},description:`Additional class names for the list item.`},loading:{required:!1,tsType:{name:`boolean`},description:`If true, the list item shows a loading state.`},disabled:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is disabled.`},hidden:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is hidden.`},active:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is active.`},selected:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is selected.`},expanded:{required:!1,tsType:{name:`boolean`},description:`If true, the list item is expanded.`},onMouseEnter:{required:!1,tsType:{name:`HTMLProps['onMouseEnter']`,raw:`HTMLProps<HTMLDivElement>['onMouseEnter']`},description:`Mouse enter event handler.`},children:{required:!1,tsType:{name:`ReactNode`},description:`The children elements of the list item.`},id:{required:!1,tsType:{name:`string`},description:`Id of list item.`,defaultValue:{value:`'user'`,computed:!1}},href:{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onKeyPress:{required:!1,tsType:{name:`KeyboardEventHandler`},description:``},ariaLabel:{required:!1,tsType:{name:`ListItemHeaderProps['ariaLabel']`,raw:`ListItemHeaderProps['ariaLabel']`},description:`Used as decerning text for the ListItem without title, defaults to title`},collapsible:{required:!1,tsType:{name:`boolean`},description:`Collapsible item`},ariaControlsId:{required:!1,tsType:{name:`string`},description:``},highlightWords:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Highlight words, ie. search terms`},select:{required:!1,tsType:{name:`Omit`,elements:[{name:`intersection`,raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
} & Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
}`,signature:{properties:[{key:`inputSize`,value:{name:`DsInputProps['size']`,raw:`DsInputProps['size']`,required:!1},description:`Width of input in count of characters`},{key:`size`,value:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`}],required:!1},description:`Change size of input, according to predefined field sizes`},{key:`color`,value:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}],required:!1}},{key:`ref`,value:{name:`Ref`,elements:[{name:`HTMLInputElement`}],raw:`Ref<HTMLInputElement>`,required:!1}}]}},{name:`Omit`,elements:[{name:`DsInputProps`},{name:`union`,raw:`'data-size' | 'data-color' | 'size'`,elements:[{name:`literal`,value:`'data-size'`},{name:`literal`,value:`'data-color'`},{name:`literal`,value:`'size'`}]}],raw:`Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`}]},{name:`literal`,value:`'size'`}],raw:`Omit<InputProps, 'size'>`},description:`Select controls`},linkIcon:{required:!1,tsType:{name:`ListItemHeaderProps['linkIcon']`,raw:`ListItemHeaderProps['linkIcon']`},description:`Whether to display the item with a link icon`},title:{required:!1,tsType:{name:`string`},description:`Title`},description:{required:!1,tsType:{name:`ListItemHeaderProps['description']`,raw:`ListItemHeaderProps['description']`},description:`Description`},icon:{required:!1,tsType:{name:`ListItemHeaderProps['icon']`,raw:`ListItemHeaderProps['icon']`},description:`List item icon`},badge:{required:!1,tsType:{name:`union`,raw:`BadgeProps | ReactNode`,elements:[{name:`BadgeProps`},{name:`ReactNode`}]},description:`Optional badge`},controls:{required:!1,tsType:{name:`ReactNode`},description:`Custom controls`},label:{required:!1,tsType:{name:`string`},description:`Custom label`},containerAs:{required:!1,tsType:{name:`ListItemBaseProps['as']`,raw:`ListItemBaseProps['as']`},description:`Element type for the container (overrides 'as' for container only)`},type:{required:!0,tsType:{name:`union`,raw:`'person' | 'company' | 'group'`,elements:[{name:`literal`,value:`'person'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'group'`}]},description:``},isCurrentEndUser:{required:!1,tsType:{name:`boolean`},description:``},isDeleted:{required:!1,tsType:{name:`boolean`},description:``},favourite:{required:!1,tsType:{name:`boolean`},description:``},isPreselectedParty:{required:!1,tsType:{name:`boolean`},description:``},favouriteLabel:{required:!1,tsType:{name:`string`},description:``},onToggleFavourite:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(id: string) => void`,signature:{arguments:[{type:{name:`string`},name:`id`}],return:{name:`void`}}},description:``},accountLabel:{required:!1,tsType:{name:`string`},description:``},contextMenu:{required:!1,tsType:{name:`ContextMenuProps`},description:``},name:{required:!0,tsType:{name:`string`},description:``},groupId:{required:!1,tsType:{name:`string`},description:``},uniqueId:{required:!1,tsType:{name:`string`},description:``},parentName:{required:!1,tsType:{name:`string`},description:``},parentId:{required:!1,tsType:{name:`string`},description:``},accountIds:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``},isParent:{required:!1,tsType:{name:`boolean`},description:``},smsAlerts:{required:!1,tsType:{name:`boolean`},description:``},emailAlerts:{required:!1,tsType:{name:`boolean`},description:``},email:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'dirk@digdir.no'`,computed:!1}},phone:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'99009900'`,computed:!1}},address:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Strømsveien 102, 0162 Oslo'`,computed:!1}},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(e: ChangeEvent<HTMLInputElement>) => void`,signature:{arguments:[{type:{name:`ChangeEvent`,elements:[{name:`HTMLInputElement`}],raw:`ChangeEvent<HTMLInputElement>`},name:`e`}],return:{name:`void`}}},description:``},onModal:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(id: string, type: string) => void`,signature:{arguments:[{type:{name:`string`},name:`id`},{type:{name:`string`},name:`type`}],return:{name:`void`}}},description:``}}},Z.__docgenInfo={description:``,methods:[],displayName:`Virtualized`},Q=[`Default`,`Loading`,`ControlledPage`,`CollapsiblePage`,`AccountSelector`,`AccountSettings`,`AccountUserSettings`,`AccountCompanySettings`,`CompanyDetails`,`PersonDetails`,`UserDetails`,`Virtualized`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`({
  includeGroups = false
}: UseAccountsProps) => {
  const {
    toolbar,
    items,
    groups,
    onToggle,
    onToggleFavourite
  } = useAccountList({
    accounts: defaultAccounts,
    includeGroups
  });
  const q = toolbar?.search?.value?.toString().toLowerCase() || '';
  const controlledItems = items?.map(item => {
    return {
      ...item,
      highlightWords: q ? [q] : undefined,
      onClick: () => onToggle(item.id),
      onToggleFavourite: () => onToggleFavourite(item.id)
    };
  });
  return <Layout theme="settings">
      <AccountList groups={groups} items={controlledItems as AccountListItemProps[]} />
    </Layout>;
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useAccountList({
    accounts: defaultAccounts
  });
  const loadingItems = items?.map(item => ({
    ...item,
    groupId: 'loading',
    interactive: false,
    loading: true
  }))?.slice(0, 3);
  const loadingGroups = {
    loading: {
      title: 'Laster aktører ...'
    }
  };
  return <Layout theme="settings">
      <AccountList items={loadingItems} groups={loadingGroups} />
    </Layout>;
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`({
  layout = {
    theme: 'settings'
  },
  title = 'Controlled',
  includeGroups = false,
  collapsible = false,
  contextMenu = false,
  variant = 'default',
  virtualized = false,
  query
}: ControlledPageProps) => {
  const {
    toolbar,
    items,
    groups,
    expandedId,
    onToggle,
    onToggleFavourite,
    onSettingsChange
  } = useAccountList({
    accounts: defaultAccounts,
    includeGroups
  });
  const [modal, setModal] = useState<ModalProps>({});
  const onModal = (id: string, type: string) => {
    setModal({
      id,
      type
    });
  };
  const onClose = () => setModal({});
  const modalId = modal?.id;
  const modalItem = modalId && items?.find(item => item.id === modal.id);
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      type,
      checked,
      name,
      value
    } = e.target;
    if (type === 'checkbox') {
      modalId && onSettingsChange(modalId, {
        [name]: checked
      });
    } else {
      modalId && onSettingsChange(modalId, {
        [name]: value
      });
    }
  };
  const q = query?.q || toolbar?.search?.value?.toString().toLowerCase() || '';
  const results = toolbar?.results;
  const listGroups = toolbar?.active ? results?.groups : groups;
  const listItems = toolbar?.active ? results?.items : items;
  const applicableItems = q && listItems?.filter(item => {
    if (q && item.title?.toLowerCase().includes(q)) {
      return true;
    }
    if (q) {
      return false;
    }
    return true;
  }) || listItems;
  const collapsibleItems = applicableItems?.map(item => {
    if (collapsible && expandedId === item.id) {
      return {
        ...item,
        collapsible,
        expanded: true,
        as: 'button',
        onClick: () => onToggle(item.id),
        highlightWords: q?.split(' '),
        children: <AccountDetails {...item as AccountListItemProps} onToggleFavourite={onToggleFavourite} onModal={onModal} />
      };
    }
    return {
      ...item,
      as: 'button',
      variant,
      highlightWords: q?.split(' '),
      collapsible,
      onClick: () => onToggle(item.id),
      onToggleFavourite: () => onToggleFavourite(item.id),
      contextMenu: contextMenu && getContextMenu({
        ...item,
        onModal
      })
    };
  });
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          {title}
        </Heading>
        <Toolbar {...toolbar}>
          <Switch label="Vis slettede" size="sm" />
        </Toolbar>
        <AccountList virtualized={virtualized} groups={listGroups} items={collapsibleItems as AccountListItemProps[]} />
        {modalId && modal?.type === 'phone' && <PhoneSettingsModal open={true} onClose={onClose} />}
        {modalId && modal?.type === 'email' && <EmailSettingsModal open={true} onClose={onClose} />}
        {modalId && modal?.type === 'address' && <AddressSettingsModal open={true} onClose={onClose} />}
        {modalItem && modalId && modal?.type === 'groups' && <AccountGroupsModal open={true} onClose={onClose} icon={modalItem?.icon} title={modalItem?.title as string} description={modalItem?.description as string} items={items?.filter(item => item.type === 'group') as AccountListItemProps[]} />}
        {modalItem && modalId && modal?.type === 'notifications' && <AccountAlertsModal open={true} onClose={onClose} icon={modalItem?.icon} title={modalItem?.title as string} description={modalItem?.description as string} phone={modalItem?.phone} email={modalItem?.email} smsAlerts={modalItem?.smsAlerts} emailAlerts={modalItem?.emailAlerts} onChange={onChange} />}
      </PageBase>
    </Layout>;
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`() => {
  return <ControlledPage title="Collapsible" collapsible={true} contextMenu={true} />;
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => {
  const {
    layout
  } = useProfile({
    pageId: 'accounts'
  });
  return <ControlledPage layout={{
    ...layout,
    breadcrumbs: undefined,
    theme: 'default',
    color: 'neutral',
    sidebar: {
      hidden: true
    }
  }} title="Hvem vil du representere?" variant="subtle" collapsible={false} contextMenu={true} />;
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`() => {
  const {
    layout
  } = useProfile({
    pageId: 'accounts'
  });
  return <ControlledPage layout={layout} title="Aktørinnstillinger" collapsible={true} contextMenu={true} />;
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`() => {
  return <ControlledPage query={{
    q: 'mathias'
  }} title="Aktørinnstillinger" collapsible={true} contextMenu={true} />;
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`() => {
  return <ControlledPage query={{
    q: 'brann bataljonen'
  }} title="Aktørinnstillinger" collapsible={true} contextMenu={true} />;
}`,...G.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`({
  id,
  parentId,
  uniqueId = 'XXXXXXXXX',
  title,
  description,
  icon,
  onChange,
  onModal,
  ...props
}: AccountDetailsProps) => {
  const {
    items
  } = useSettings({
    accounts: defaultAccounts
  });
  const notificationSettings = getNotificationSettings({
    id,
    ...props
  });
  const settings = [{
    id: '1',
    icon: HandshakeIcon,
    title: 'Rolle og tilganger',
    value: 'Ektefelle',
    badge: {
      label: '2 tilganger'
    },
    linkIcon: true,
    as: 'button'
  }, {
    id: '2a',
    title: 'Varslinger på SMS',
    icon: BellIcon,
    linkIcon: true,
    onClick: () => onModal?.(id, 'notifications'),
    as: 'button'
  }, {
    id: '2b',
    title: 'Varslinger på e-post',
    icon: BellIcon,
    linkIcon: true,
    onClick: () => onModal?.(id, 'notifications'),
    as: 'button'
  }, {
    ...notificationSettings,
    id: '2',
    icon: BellIcon,
    linkIcon: true,
    onClick: () => onModal?.(id, 'notifications'),
    as: 'button'
  }, {
    id: '3',
    icon: HashtagIcon,
    title: 'Organisasjonsnummer',
    value: 'XXX YYY ZZZ'
  }];
  const buttons = [{
    label: 'Gå til innboks'
  }, {
    label: 'Tilgangsstyring'
  }];
  const parentAccount = items?.find(item => 'id' in item && item.id === parentId) || {
    id,
    icon,
    title,
    uniqueId
  };
  const childAcconts = items?.filter(item => 'parentId' in item && item.parentId === parentAccount.id)?.map(child => {
    return {
      avatar: child?.icon,
      title: child?.title,
      description: 'XXX XXX XXX',
      selected: child.id === id,
      href: '#'
    };
  });
  const organization = childAcconts && [{
    avatar: parentAccount.icon,
    title: parentAccount.title,
    description: 'YYY YYY YYY',
    href: '#',
    selected: parentAccount.id === id,
    items: childAcconts
  }];
  return <AccountListItemDetails color="company" organization={organization as AccountListItemDetailsProps['organization']} buttons={buttons as AccountListItemDetailsProps['buttons']} settings={settings as AccountListItemDetailsProps['settings']} />;
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`({
  id,
  uniqueId = 'XXXXXX YYYYYY',
  isCurrentEndUser,
  address,
  onModal,
  ...props
}: AccountDetailsProps) => {
  const notificationSettings = getNotificationSettings({
    id,
    ...props
  });
  const settings = [{
    id: '1',
    icon: HandshakeIcon,
    title: 'Rolle og tilganger',
    value: 'Ektefelle',
    badge: {
      label: '2 tilganger'
    },
    linkIcon: true,
    as: 'button'
  }, {
    ...notificationSettings,
    id: '2',
    icon: BellIcon,
    linkIcon: true,
    onClick: () => onModal?.(id, 'notifications'),
    as: 'button'
  }, {
    id: '3',
    icon: HashtagIcon,
    title: 'Fødselsnummer',
    value: uniqueId
  }];
  const buttons = [{
    label: 'Gå til innboks'
  }, {
    label: 'Tilgangsstyring'
  }];
  return <AccountListItemDetails color="person" buttons={buttons as AccountListItemDetailsProps['buttons']} settings={settings as AccountListItemDetailsProps['settings']} />;
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`({
  id = 'user',
  phone = '99009900',
  address = 'Strømsveien 102, 0162 Oslo',
  email = 'dirk@digdir.no',
  onModal
}: AccountDetailsProps) => {
  const settings = [{
    id: '1',
    icon: MobileIcon,
    title: 'Mobiltelefon',
    value: phone,
    badge: {
      label: 'Endre',
      variant: 'text'
    },
    onClick: () => onModal?.(id, 'phone'),
    linkIcon: true,
    as: 'button'
  }, {
    id: '2',
    icon: PaperplaneIcon,
    title: 'E-postadresse',
    value: email,
    badge: {
      label: 'Endre e-post',
      variant: 'text'
    },
    onClick: () => onModal?.(id, 'email'),
    linkIcon: true,
    as: 'button'
  }, {
    id: '3',
    icon: HouseHeartIcon,
    title: 'Adresse',
    value: address,
    badge: {
      label: 'Endre adresse',
      variant: 'text'
    },
    onClick: () => onModal?.(id, 'address'),
    linkIcon: true,
    as: 'button'
  }];
  const buttons = [{
    label: 'Gå til innboks'
  }, {
    label: 'Tilgangsstyring'
  }];
  return <AccountListItemDetails color="person" buttons={buttons as AccountListItemDetailsProps['buttons']} settings={settings as AccountListItemDetailsProps['settings']} />;
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`() => {
  return <ControlledPage virtualized={true} includeGroups={true} collapsible={true} contextMenu={true} />;
}`,...Z.parameters?.docs?.source}}}})))()}export{B as n,$ as r,be as t};