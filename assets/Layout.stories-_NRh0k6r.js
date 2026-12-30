import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{a as n,i as r,on as i}from"./iframe-DOKdghws.js";import{n as a,r as o}from"./inboxMenu-BfQKFyF6.js";import{n as s,t as c}from"./Badge-th8Uhylr.js";import{n as l,t as u}from"./footer-D-9sJ1Is.js";import{n as d,t as f}from"./Heading-CnKffSVk.js";import{n as p,t as ee}from"./DialogList-DQ8v57sX.js";import{n as te,t as m}from"./Layout-DPJ_nd9F.js";import{n as h,t as g}from"./List-DkJtv32b.js";import{n as _,t as v}from"./Toolbar-BkKOjE8C.js";import{n as y,t as b}from"./Flex-B_PdxzHn.js";import{n as x,t as S}from"./PageBase-BeiHCcS9.js";import{n as C,t as ne}from"./useAccountMenu-GDG6sfRa.js";import{n as re,t as ie}from"./header-CxkARUtQ.js";import{a as w,r as T}from"./useLocale-Dk7_kvCY.js";import{n as E,t as D}from"./useLayout-DfzvhVfw.js";import{n as O,t as k}from"./skipLink-6I0YUCpP.js";import{n as A,t as j}from"./inboxSection-PitNhCcz.js";var M=t({AccountSelectionAsMain:()=>V,AccountSelectionAsMainWithCookieBanner:()=>H,Fullscreen:()=>K,HiddenSidebar:()=>G,InboxLayout:()=>Z,LogInView:()=>B,MenuCoversPageOnSmallScreens:()=>z,Preview:()=>R,Profile:()=>q,SidebarReference:()=>J,StickySidebar:()=>W,WithBanner:()=>Y,WithCustomBanner:()=>X,WithEnglishLanguage:()=>U,__namedExportsOrder:()=>Q,default:()=>L}),N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),y(),n(),p(),d(),te(),h(),x(),_(),A(),l(),re(),o(),k(),ne(),T(),D(),N=i(),{expect:P,userEvent:F,waitFor:I}=__STORYBOOK_MODULE_TEST__,L={title:`Layout/Layout`,component:m,parameters:{layout:`fullscreen`,docs:{source:{type:`code`}}},args:{theme:`subtle`,skipLink:O,header:ie,footer:u,sidebar:{menu:a},children:(0,N.jsxs)(b,{align:`center`,justify:`center`,style:{border:`1px dashed`,width:`100%`,height:`100%`,gap:5},children:[`Content`,(0,N.jsx)(`a`,{href:`https://altinn.no`,children:`with a focusable item`})]}),color:`company`,accountSelectionAsMain:void 0},argTypes:{color:{control:`select`,options:[`company`,`neutral`,`person`]},accountSelectionAsMain:{control:`select`,options:[!0,!1,void 0]}}},R=e=>{let t=E(e),n={...C({accountId:`diaspora`}),virtualized:!0},i=w({accountId:`diaspora`}),a={accountMenu:n};return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,header:{...t.header,accountSelector:a,globalMenu:i},children:e.children})})},z={globals:{viewport:{value:`mobile1`}},parameters:{screenshot:{skip:!0}},render:e=>(0,N.jsx)(R,{...e}),play:async({canvasElement:e})=>{let t=e.ownerDocument;P(window.innerWidth).toBeLessThan(1024);let n=t.querySelector(`#header-menu-root > button`),r=t.getElementById(`main-content`),i=t.querySelector(`header`);P(r.closest(`[inert]`)).toBeNull(),await F.click(n),await I(()=>P(n).toHaveAttribute(`aria-expanded`,`true`)),P(r.closest(`[inert]`)).not.toBeNull(),P(i.parentElement?.querySelector(`:scope > footer`)?.closest(`[inert]`)).not.toBeNull(),P(i.closest(`[inert]`)).toBeNull(),P(t.getElementById(`header-menu-panel`)).not.toHaveAttribute(`aria-modal`),await F.click(n),await I(()=>P(n).toHaveAttribute(`aria-expanded`,`false`)),P(t.querySelectorAll(`[inert]`)).toHaveLength(0);let a=t.querySelector(`button[aria-haspopup="dialog"]`);await F.click(a),await I(()=>P(a).toHaveAttribute(`aria-expanded`,`true`)),P(r.closest(`[inert]`)).not.toBeNull(),P(i.closest(`[inert]`)).toBeNull(),P(t.getElementById(`header-account`)?.closest(`[inert]`)).toBeNull(),await F.keyboard(`{Escape}`),await I(()=>P(r.closest(`[inert]`)).toBeNull())}},B=e=>{let t=E(e),n={...C({accountId:`diaspora`}),virtualized:!0,currentAccount:void 0,items:[]},i=w({accountId:`diaspora`}),a={accountMenu:n},o=()=>{alert(`Login clicked`)};return console.info(i),(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,header:{...t.header,accountSelector:a,globalMenu:i,onLoginClick:o},children:e.children})})},V=e=>{let t=E(e),n={...C({accountId:`diaspora`}),virtualized:!0},i=w({accountId:`diaspora`}),a={accountMenu:n};return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,accountSelectionAsMain:!0,header:{...t.header,accountSelector:a,globalMenu:i},children:e.children})})},H=e=>{let t=E(e),n={...C({accountId:`diaspora`}),virtualized:!0},i=w({accountId:`diaspora`}),a={accountMenu:n};return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,accountSelectionAsMain:!0,cookieBanner:{onAccept:()=>console.log(`Consent granted`),onReject:()=>console.log(`Consent denied`)},header:{...t.header,accountSelector:a,globalMenu:i},children:e.children})})},U=e=>{let t=E(e),n=C({accountId:`diaspora`}),i=w({accountId:`diaspora`}),a={accountMenu:n};return(0,N.jsx)(r,{languageCode:`en`,children:(0,N.jsx)(m,{...e,...t,header:{...t.header,accountSelector:a,globalMenu:i},children:e.children})})},W=e=>{let t=E(e);return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,sidebar:{...e.sidebar,sticky:!0},children:(0,N.jsx)(S,{children:(0,N.jsx)(g,{items:Array.from({length:30},(e,t)=>{let n={type:`person`,name:t+`Item `+t*t};return{id:`i`+t,groupId:t>10?`2`:`1`,icon:n,title:`Item ${t+1}`}})})})})})},G=e=>{let t=E(e);return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,sidebar:{...e.sidebar,hidden:!0},children:e.children})})},K=e=>{let t=E(e);return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,theme:`default`,sidebar:void 0,children:e.children})})},q=e=>{let t=E(e),n=C({accountId:`diaspora`}),i=w({accountId:`diaspora`}),a={accountMenu:n};return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,header:{...t.header,accountSelector:a,globalMenu:i},color:`person`,children:e.children})})},J=e=>{let t=E(e),n=C({accountId:`diaspora`}),i=w({accountId:`diaspora`}),a={accountMenu:n};return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,header:{...t.header,accountSelector:a,globalMenu:i},sidebar:{...e.sidebar,footer:(0,N.jsx)(c,{label:`Beta`,variant:`base`,color:`neutral`,size:`sm`})},children:e.children})})},Y=e=>{let t=E(e),n={...C({accountId:`diaspora`}),virtualized:!0},i=w({accountId:`diaspora`}),a={accountMenu:n};return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,header:{...t.header,accountSelector:a,globalMenu:i},banner:{title:`19. juni skrus gamle Altinn av.`,link:{label:`Dette må du passe på.`,href:`#`}},children:e.children})})},X=e=>{let t=E(e),n={...C({accountId:`diaspora`}),virtualized:!0},i=w({accountId:`diaspora`}),a={accountMenu:n};return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,header:{...t.header,accountSelector:a,globalMenu:i},banner:{title:`19. juni skrus gamle Altinn av.`,link:{label:`Dette må du passe på.`,href:`#`},color:`warning`,variant:`alert`},children:e.children})})},Z=e=>{let t=E(e),n=C({accountId:`diaspora`}),i=w({accountId:`diaspora`}),a={accountMenu:n},o={...t.sidebar,sticky:!0},s={...t.header,accountSelector:a,globalMenu:i},c={ariaLabel:`Du er her:`,items:[{label:`Innboks`,href:`#`},{label:`Arkiv`,href:`#`}]},l={accountMenu:{label:n?.currentAccount?.title,items:n?.items,searchable:!0},search:{placeholder:`Søk`,collapsible:!0}};return(0,N.jsx)(r,{children:(0,N.jsx)(m,{...e,...t,sidebar:o,header:s,breadcrumbs:c,children:(0,N.jsxs)(S,{children:[(0,N.jsx)(f,{size:`xl`,as:`h1`,children:`Page title`}),(0,N.jsx)(v,{...l}),(0,N.jsx)(ee,{...j})]})})})},R.__docgenInfo={description:``,methods:[],displayName:`Preview`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},B.__docgenInfo={description:``,methods:[],displayName:`LogInView`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},V.__docgenInfo={description:``,methods:[],displayName:`AccountSelectionAsMain`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},H.__docgenInfo={description:``,methods:[],displayName:`AccountSelectionAsMainWithCookieBanner`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},U.__docgenInfo={description:``,methods:[],displayName:`WithEnglishLanguage`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},W.__docgenInfo={description:``,methods:[],displayName:`StickySidebar`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},G.__docgenInfo={description:``,methods:[],displayName:`HiddenSidebar`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},K.__docgenInfo={description:``,methods:[],displayName:`Fullscreen`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},q.__docgenInfo={description:``,methods:[],displayName:`Profile`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},J.__docgenInfo={description:``,methods:[],displayName:`SidebarReference`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},Y.__docgenInfo={description:``,methods:[],displayName:`WithBanner`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},X.__docgenInfo={description:``,methods:[],displayName:`WithCustomBanner`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},Z.__docgenInfo={description:``,methods:[],displayName:`InboxLayout`,props:{banner:{required:!1,tsType:{name:`LayoutBannerProps`},description:``},color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},theme:{required:!1,tsType:{name:`union`,raw:`'default' | 'subtle' | 'neutral' | 'inbox' | 'settings'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'inbox'`},{name:`literal`,value:`'settings'`}]},description:``},header:{required:!1,tsType:{name:`GlobalHeaderProps`},description:``},footer:{required:!1,tsType:{name:`FooterProps`},description:``},sidebar:{required:!1,tsType:{name:`SidebarProps`},description:``},content:{required:!1,tsType:{name:`ContentProps`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},skipLink:{required:!1,tsType:{name:`SkipLinkProps`},description:``},cookieBanner:{required:!1,tsType:{name:`CookieBannerProps`},description:``},breadcrumbs:{required:!1,tsType:{name:`BreadcrumbsProps`},description:``},accountSelectionAsMain:{required:!1,tsType:{name:`boolean`},description:`Render the account selector as the page's main content instead of a header dialog,
forcing the user to select an account before continuing.`}}},Q=[`Preview`,`MenuCoversPageOnSmallScreens`,`LogInView`,`AccountSelectionAsMain`,`AccountSelectionAsMainWithCookieBanner`,`WithEnglishLanguage`,`StickySidebar`,`HiddenSidebar`,`Fullscreen`,`Profile`,`SidebarReference`,`WithBanner`,`WithCustomBanner`,`InboxLayout`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = {
    ...useAccountMenu({
      accountId: 'diaspora'
    }),
    virtualized: true
  };
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu: accountMenu
  };
  return <RootProvider>
      <Layout {...args} {...layout} header={{
      ...layout.header,
      accountSelector: accountSelector,
      globalMenu: globalMenu
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
  // storycap captures after the viewport has been reset, so a baseline here would show the desktop rendering.
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: (args: LayoutStoryArgs) => <Preview {...args} />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    expect(window.innerWidth).toBeLessThan(1024);
    const menuButton = doc.querySelector('#header-menu-root > button') as HTMLElement;
    const main = doc.getElementById('main-content') as HTMLElement;
    const header = doc.querySelector('header') as HTMLElement;
    expect(main.closest('[inert]')).toBeNull();
    await userEvent.click(menuButton);
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'true'));
    expect(main.closest('[inert]')).not.toBeNull();
    expect(header.parentElement?.querySelector(':scope > footer')?.closest('[inert]')).not.toBeNull();
    expect(header.closest('[inert]')).toBeNull();
    expect(doc.getElementById('header-menu-panel')).not.toHaveAttribute('aria-modal');
    await userEvent.click(menuButton);
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'false'));
    expect(doc.querySelectorAll('[inert]')).toHaveLength(0);
    const accountButton = doc.querySelector('button[aria-haspopup="dialog"]') as HTMLElement;
    await userEvent.click(accountButton);
    await waitFor(() => expect(accountButton).toHaveAttribute('aria-expanded', 'true'));
    expect(main.closest('[inert]')).not.toBeNull();
    expect(header.closest('[inert]')).toBeNull();
    expect(doc.getElementById('header-account')?.closest('[inert]')).toBeNull();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(main.closest('[inert]')).toBeNull());
  }
}`,...z.parameters?.docs?.source},description:{story:`On small screens the global menu covers the page. The header stays usable, the page behind does not.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = {
    ...useAccountMenu({
      accountId: 'diaspora'
    }),
    virtualized: true
  };
  const accountMenuNotLoggedIn = {
    ...accountMenu,
    currentAccount: undefined,
    items: []
  };
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu: accountMenuNotLoggedIn
  };
  const onLoginClick = () => {
    alert('Login clicked');
  };
  console.info(globalMenu);
  return <RootProvider>
      <Layout {...args} {...layout} header={{
      ...layout.header,
      accountSelector: accountSelector,
      globalMenu: globalMenu,
      onLoginClick: onLoginClick
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = {
    ...useAccountMenu({
      accountId: 'diaspora'
    }),
    virtualized: true
  };
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu
  };
  return <RootProvider>
      <Layout {...args} {...layout} accountSelectionAsMain header={{
      ...layout.header,
      accountSelector,
      globalMenu
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = {
    ...useAccountMenu({
      accountId: 'diaspora'
    }),
    virtualized: true
  };
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu
  };
  return <RootProvider>
      <Layout {...args} {...layout} accountSelectionAsMain cookieBanner={{
      onAccept: () => console.log('Consent granted'),
      onReject: () => console.log('Consent denied')
    }} header={{
      ...layout.header,
      accountSelector,
      globalMenu
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = useAccountMenu({
    accountId: 'diaspora'
  });
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu: accountMenu
  };
  return <RootProvider languageCode="en">
      <Layout {...args} {...layout} header={{
      ...layout.header,
      accountSelector: accountSelector,
      globalMenu: globalMenu
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  return <RootProvider>
      <Layout {...args} {...layout} sidebar={{
      ...args.sidebar,
      sticky: true
    }}>
        <PageBase>
          <List items={Array.from({
          length: 30
        }, (_, i) => {
          const avatar = {
            type: 'person',
            name: i + 'Item ' + i * i
          };
          return {
            id: 'i' + i,
            groupId: i > 10 ? '2' : '1',
            icon: avatar,
            title: \`Item \${i + 1}\`
          };
        }) as ListItemProps[]} />
        </PageBase>
      </Layout>
    </RootProvider>;
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  return <RootProvider>
      <Layout {...args} {...layout} sidebar={{
      ...args.sidebar,
      hidden: true
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  return <RootProvider>
      <Layout {...args} {...layout} theme="default" sidebar={undefined}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = useAccountMenu({
    accountId: 'diaspora'
  });
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu: accountMenu
  };
  return <RootProvider>
      <Layout {...args} {...layout} header={{
      ...layout.header,
      accountSelector: accountSelector,
      globalMenu: globalMenu
    }} color="person">
        {args.children}
      </Layout>
    </RootProvider>;
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = useAccountMenu({
    accountId: 'diaspora'
  });
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu: accountMenu
  };
  return <RootProvider>
      <Layout {...args} {...layout} header={{
      ...layout.header,
      accountSelector: accountSelector,
      globalMenu: globalMenu
    }} sidebar={{
      ...args.sidebar,
      footer: <Badge label="Beta" variant="base" color="neutral" size="sm" />
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = {
    ...useAccountMenu({
      accountId: 'diaspora'
    }),
    virtualized: true
  };
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu
  };
  return <RootProvider>
      <Layout {...args} {...layout} header={{
      ...layout.header,
      accountSelector,
      globalMenu
    }} banner={{
      title: '19. juni skrus gamle Altinn av.',
      link: {
        label: 'Dette må du passe på.',
        href: '#'
      }
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = {
    ...useAccountMenu({
      accountId: 'diaspora'
    }),
    virtualized: true
  };
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu
  };
  return <RootProvider>
      <Layout {...args} {...layout} header={{
      ...layout.header,
      accountSelector,
      globalMenu
    }} banner={{
      title: '19. juni skrus gamle Altinn av.',
      link: {
        label: 'Dette må du passe på.',
        href: '#'
      },
      color: 'warning',
      variant: 'alert'
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const accountMenu = useAccountMenu({
    accountId: 'diaspora'
  });
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const accountSelector: AccountSelectorProps = {
    accountMenu: accountMenu
  };
  const sidebar = {
    ...layout.sidebar,
    sticky: true
  };
  const header = {
    ...layout.header,
    accountSelector: accountSelector,
    globalMenu: globalMenu
  };
  const breadcrumbs = {
    ariaLabel: 'Du er her:',
    items: [{
      label: 'Innboks',
      href: '#'
    }, {
      label: 'Arkiv',
      href: '#'
    }]
  };
  const toolbar = {
    accountMenu: {
      label: accountMenu?.currentAccount?.title,
      items: accountMenu?.items,
      searchable: true
    },
    search: {
      placeholder: 'Søk',
      collapsible: true
    }
  };
  return <RootProvider>
      <Layout {...args} {...layout} sidebar={sidebar} header={header} breadcrumbs={breadcrumbs}>
        <PageBase>
          <Heading size="xl" as="h1">
            Page title
          </Heading>
          <Toolbar {...toolbar} />
          <DialogList {...inboxSection} />
        </PageBase>
      </Layout>
    </RootProvider>;
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,R as i,G as n,M as r,V as t};