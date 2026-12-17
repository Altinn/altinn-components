var d=Object.defineProperty;var r=(p,c)=>d(p,"name",{value:c,configurable:!0});import{a8 as t,c as n,T as m}from"./iframe-CAAaziJe.js";import{S as B}from"./SearchField-DvcktV41.js";import{B as o}from"./ButtonGroup-D1JW3iB3.js";import{B as a}from"./ButtonGroupDivider-BbRoEitj.js";import{S as l}from"./ChevronUpDown-BDHbFg9l.js";import{S as h}from"./Plus-Dzx8gj6F.js";import{S as x}from"./Bookmark-CfpliSFm.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-xW4qx__m.js";import"./MenuListItem-BpPaYnXa.js";import"./MenuListDivider-BvNs-fgq.js";import"./MenuItem-DcmANMN0.js";import"./CheckboxUncheckedIcon-BQUgemmo.js";import"./RadioUncheckedIcon-ZVOQGOJ9.js";import"./ItemMedia-BHQcFyS6.js";import"./Avatar-DcxqhCqt.js";import"./AvatarGroup-B4M1xFOS.js";import"./ItemLabel-CgK4yhQs.js";import"./Heading-B6yUICpu.js";import"./useHighlightedText-D_pgxdaO.js";import"./ItemControls-CxL0FHMI.js";import"./Badge-CgkfBtxH.js";import"./Tooltip-BodCEiSC.js";import"./ChevronRight-BD6CsJFs.js";import"./FieldBase-Df3ldyKe.js";import"./Typography-LRbnna7P.js";import"./Field-BYw4vKO6.js";import"./Label-Bt85vxI4.js";import"./Input-dwLRjzZg.js";import"./useMenu-Bub3arbl.js";import"./InformationSquare-8hDusxul.js";const V={title:"Button/ButtonGroup",component:o,parameters:{},args:{children:"Button"}},e=r(()=>t.jsxs(o,{children:[t.jsx(n,{children:"Button"}),t.jsx(n,{children:"Button"}),t.jsx(n,{children:"Button"})]}),"Default"),s=r(()=>t.jsxs(o,{connected:!0,children:[t.jsx(n,{children:"Button 1"}),t.jsx(n,{children:"Button 2"}),t.jsx(n,{children:"Button 3"})]}),"Connected"),i=r(()=>t.jsxs(o,{connected:!0,children:[t.jsx(n,{children:"Button 1"}),t.jsx(a,{}),t.jsx(n,{children:"Button 2"}),t.jsx(a,{}),t.jsx(n,{children:"Button 3"})]}),"WithDivider"),u=r(()=>t.jsxs(o,{size:"xs",children:[t.jsxs(n,{children:[t.jsx("span",{children:"Menu"}),t.jsx(l,{})]}),t.jsx(B,{placeholder:"Search"}),t.jsxs(o,{connected:!0,variant:"tinted",children:[t.jsx(n,{variant:"tinted",children:"Filter"}),t.jsx(a,{variant:"tinted"}),t.jsx(n,{variant:"tinted",children:t.jsx(m,{})})]}),t.jsxs(n,{variant:"outline",children:[t.jsx(h,{}),t.jsx("span",{children:"Add"})]}),t.jsxs(n,{variant:"ghost",children:[t.jsx(x,{}),t.jsx("span",{children:"Save"})]})]}),"Toolbar");e.__docgenInfo={description:"",methods:[],displayName:"Default"};s.__docgenInfo={description:"",methods:[],displayName:"Connected"};i.__docgenInfo={description:"",methods:[],displayName:"WithDivider"};u.__docgenInfo={description:"",methods:[],displayName:"Toolbar"};const Y=["Default","Connected","WithDivider","Toolbar"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
