var l=Object.defineProperty;var c=(a,n)=>l(a,"name",{value:n,configurable:!0});import{a7 as o,c as p}from"./iframe-gBb7SvVZ.js";import{B as d}from"./BreadcrumbsLink-AYbfNG8n.js";import{S as u}from"./ArrowLeft-bp1zLnZ6.js";import{F as g}from"./Flex-KeFZ3m2G.js";import{S as b}from"./ArrowRedo-kphYttSy.js";import{S as k}from"./ClockDashed-D7Q_kP1j.js";import{C as B}from"./ContextMenu-DpgPrU9i.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-XzJ4z0tL.js";import"./useDropdownMenuController-CWCxiMYh.js";import"./useIsDesktop-C0DuHpd2.js";import"./Dropdown-NvlEZ_2n.js";import"./SearchField-1aQcExU6.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-B4hoj0if.js";import"./MenuListItem-2DKjYMLC.js";import"./MenuListDivider-Dk2dgDOr.js";import"./MenuItem-DgPQbBHK.js";import"./CheckboxUncheckedIcon-Chd0qL4I.js";import"./RadioUncheckedIcon-BoMxDrIb.js";import"./ItemMedia-cuVCZBQu.js";import"./Avatar-DVZOBGWt.js";import"./AvatarGroup-BcBZegHS.js";import"./ItemLabel-rX6TMdca.js";import"./Heading-CfeHhzT8.js";import"./useHighlightedText-DVjhMGgU.js";import"./ItemControls-CxBwRPmj.js";import"./Badge-BD5MkZEJ.js";import"./Tooltip-DU6waSLX.js";import"./ChevronRight-DBjTZtqt.js";import"./FieldBase-DH0e8zYg.js";import"./Typography-B6OxEua6.js";import"./Field-Cir2Hjex.js";import"./Label-C14Hyjf1.js";import"./Input-Bi6jbGKN.js";import"./useMenu-CyKiI9VU.js";import"./InformationSquare-BaYI_bPo.js";const x="_controls_9bu1z_7",S={controls:x},f=c(({color:a,padding:n,breadcrumbs:s,backButton:i={as:"a",label:"Back"},controls:m})=>o.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:a,padding:n,children:[s?o.jsx(d,{items:s}):o.jsxs(p,{...i,variant:"ghost",size:"sm",children:[o.jsx(u,{"aria-hidden":"true"}),o.jsx("span",{children:i?.label||"Back"})]}),m&&o.jsx("div",{className:S.controls,children:m})]}),"PageNav"),no={title:"Page/PageNav",component:f,tags:["autodocs"],parameters:{},args:{backButton:{label:"Tilbake"}}},t={args:{breadcrumbs:[{label:"Home"},{label:"Section"},{label:"Article"}]}},r={args:{backButton:{label:"Tilbake"}}},e={args:{backButton:{label:"Tilbake"},controls:o.jsx(B,{id:"context-menu",items:[{id:"1",groupId:"1",icon:b,title:"Del og gi tilgang"},{id:"5",groupId:"3",icon:k,title:"Aktivitetslogg"}]})}},so=["Breadcrumbs","BackButton","BackButtonAndControls"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    breadcrumbs: [{
      label: 'Home'
    }, {
      label: 'Section'
    }, {
      label: 'Article'
    }]
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    backButton: {
      label: 'Tilbake'
    }
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    backButton: {
      label: 'Tilbake'
    },
    controls: <ContextMenu id="context-menu" items={[{
      id: '1',
      groupId: '1',
      icon: ArrowRedoIcon,
      title: 'Del og gi tilgang'
    }, {
      id: '5',
      groupId: '3',
      icon: ClockDashedIcon,
      title: 'Aktivitetslogg'
    }]} />
  }
}`,...e.parameters?.docs?.source}}};export{r as BackButton,e as BackButtonAndControls,t as Breadcrumbs,so as __namedExportsOrder,no as default};
