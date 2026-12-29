var d=Object.defineProperty;var r=(p,c)=>d(p,"name",{value:c,configurable:!0});import{a8 as t,c as n,T as m}from"./iframe-JXjuslO6.js";import{S as B}from"./SearchField-Xq5gtN97.js";import{B as o}from"./ButtonGroup-C94HiW8A.js";import{B as a}from"./ButtonGroupDivider-BbRE0oQU.js";import{S as l}from"./ChevronUpDown-C2HbbWsx.js";import{S as h}from"./Plus-ClLCNCPE.js";import{S as x}from"./Bookmark-D7_BBsvq.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DBle2dXn.js";import"./MenuListItem-DA7uA8Ss.js";import"./MenuListDivider-V3rUubFg.js";import"./MenuItem-DKGeMo2I.js";import"./CheckboxUncheckedIcon-B5VU4pxW.js";import"./RadioUncheckedIcon-CcE5aUYM.js";import"./ItemMedia-DEvg5-Jn.js";import"./Avatar-C9p6tSQ6.js";import"./AvatarGroup-FW6nVCDc.js";import"./ItemLabel-9kK1hOeM.js";import"./Heading-D3a_4i8V.js";import"./useHighlightedText-D6WNaydW.js";import"./ItemControls-DqFrv48F.js";import"./Badge-NuUoPkqU.js";import"./Tooltip-BgIsr9PA.js";import"./ChevronRight-DoLJ3KTI.js";import"./FieldBase-B5Q1vyIU.js";import"./Typography-JGGV451W.js";import"./Field-BDczon56.js";import"./Label-D-P0z4oY.js";import"./Input-DeNiUCHa.js";import"./useMenu-BMMDuDj9.js";import"./InformationSquare-D2dqly8P.js";const V={title:"Button/ButtonGroup",component:o,parameters:{},args:{children:"Button"}},e=r(()=>t.jsxs(o,{children:[t.jsx(n,{children:"Button"}),t.jsx(n,{children:"Button"}),t.jsx(n,{children:"Button"})]}),"Default"),s=r(()=>t.jsxs(o,{connected:!0,children:[t.jsx(n,{children:"Button 1"}),t.jsx(n,{children:"Button 2"}),t.jsx(n,{children:"Button 3"})]}),"Connected"),i=r(()=>t.jsxs(o,{connected:!0,children:[t.jsx(n,{children:"Button 1"}),t.jsx(a,{}),t.jsx(n,{children:"Button 2"}),t.jsx(a,{}),t.jsx(n,{children:"Button 3"})]}),"WithDivider"),u=r(()=>t.jsxs(o,{size:"xs",children:[t.jsxs(n,{children:[t.jsx("span",{children:"Menu"}),t.jsx(l,{})]}),t.jsx(B,{placeholder:"Search"}),t.jsxs(o,{connected:!0,variant:"tinted",children:[t.jsx(n,{variant:"tinted",children:"Filter"}),t.jsx(a,{variant:"tinted"}),t.jsx(n,{variant:"tinted",children:t.jsx(m,{})})]}),t.jsxs(n,{variant:"outline",children:[t.jsx(h,{}),t.jsx("span",{children:"Add"})]}),t.jsxs(n,{variant:"ghost",children:[t.jsx(x,{}),t.jsx("span",{children:"Save"})]})]}),"Toolbar");e.__docgenInfo={description:"",methods:[],displayName:"Default"};s.__docgenInfo={description:"",methods:[],displayName:"Connected"};i.__docgenInfo={description:"",methods:[],displayName:"WithDivider"};u.__docgenInfo={description:"",methods:[],displayName:"Toolbar"};const Y=["Default","Connected","WithDivider","Toolbar"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
  return <ButtonGroup>
      <Button>Button</Button>
      <Button>Button</Button>
      <Button>Button</Button>
    </ButtonGroup>;
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  return <ButtonGroup connected>
      <Button>Button 1</Button>
      <Button>Button 2</Button>
      <Button>Button 3</Button>
    </ButtonGroup>;
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => {
  return <ButtonGroup connected>
      <Button>Button 1</Button>
      <ButtonGroupDivider />
      <Button>Button 2</Button>
      <ButtonGroupDivider />
      <Button>Button 3</Button>
    </ButtonGroup>;
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
  return <ButtonGroup size="xs">
      <Button>
        <span>Menu</span>
        <ChevronUpDownIcon />
      </Button>
      <SearchField placeholder="Search" />
      <ButtonGroup connected variant="tinted">
        <Button variant="tinted">Filter</Button>
        <ButtonGroupDivider variant="tinted" />
        <Button variant="tinted">
          <XMarkIcon />
        </Button>
      </ButtonGroup>
      <Button variant="outline">
        <PlusIcon />
        <span>Add</span>
      </Button>
      <Button variant="ghost">
        <BookmarkIcon />
        <span>Save</span>
      </Button>
    </ButtonGroup>;
}`,...u.parameters?.docs?.source}}};export{s as Connected,e as Default,u as Toolbar,i as WithDivider,Y as __namedExportsOrder,V as default};
