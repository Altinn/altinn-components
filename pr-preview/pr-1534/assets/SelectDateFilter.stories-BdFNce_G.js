var S=Object.defineProperty;var a=(e,r)=>S(e,"name",{value:r,configurable:!0});import{a8 as t}from"./iframe-CXSTY4GO.js";import{S as b}from"./SelectDateFilter-aQ9fFmgs.js";import{t as u}from"./example.data-m1TajjQo.js";import{a as v}from"./example.hooks-7OMZOVKZ.js";import{T as g,a as w}from"./Toolbar-eRhxWnLl.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-EMPSJ93W.js";import"./MenuItem-C-i-Xj0n.js";import"./CheckboxUncheckedIcon-J2Ngmh_Z.js";import"./RadioUncheckedIcon-o_FUBgxZ.js";import"./ItemMedia-DZQpd6Zi.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./ItemLabel-DBXSYi53.js";import"./Heading-J3v0ddBB.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./ItemControls-C-u8W0D8.js";import"./Badge-BUHgBHff.js";import"./Tooltip-jIhXyOsp.js";import"./ChevronRight-DNV60ifM.js";import"./ArrowUndo-D2T0lI2W.js";import"./MenuListDivider-BTI4_pAi.js";import"./Fieldset-CP3pr826.js";import"./Field-CSEXIIXk.js";import"./Label-Dm5t9MNB.js";import"./Input-D70xpeYy.js";import"./SearchField-Bo-Fkifi.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-FpbBNwO-.js";import"./FieldBase-CVemBh0X.js";import"./Typography-Domm4JoP.js";import"./useMenu-BQEAYqG9.js";import"./InformationSquare-B0wuiw1o.js";import"./Paperclip-4bvWJScg.js";import"./Eye-B49etBEC.js";import"./MenuHamburger-dRP6MpHb.js";import"./useDropdownMenuController-BUYTvkVM.js";import"./useIsDesktop-BwH1CXJ2.js";import"./Dropdown-Df5PcAFj.js";import"./Plus-CI68wbPt.js";import"./ButtonGroup-D5c3OPgb.js";import"./ButtonGroupDivider-vNNU_t8R.js";import"./ChevronUpDown-DTbyP_oO.js";import"./ToolbarMenu-Bq2Cl9l9.js";import"./ToolbarSearch-CQVPaFSD.js";const{expect:o,userEvent:F,waitFor:f,within:i}=__STORYBOOK_MODULE_TEST__,xt={title:"Toolbar/SelectDateFilter",component:b,parameters:{},args:{}},s=a(()=>{const e=v({filters:[{...u,as:b}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"Datepicker"),l=a(()=>{const e=v({filters:[{...u,as:b,removable:!0}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"RemovableDatepicker"),c=a(()=>{const e=u.items.map(n=>({...n,name:"date"})),r=v({filters:[{...u,items:e,name:"date",as:b}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...r})}),t.jsx("hr",{}),JSON.stringify(r.filterState)]})},"CustomName"),d={parameters:{screenshot:{skip:!0}},render:a(()=>t.jsx(s,{}),"render"),play:a(async({canvasElement:e})=>{const r=i(e),n=e.ownerDocument,x=await r.findByRole("button",{name:"Dato ...: Tid"});o(x).toHaveAttribute("aria-haspopup","dialog"),await F.click(x);const m=await i(n.body).findByRole("dialog",{name:"Dato ..."});o(x).toHaveAttribute("aria-controls",m.id);const p=i(m).getByRole("listbox");await f(()=>o(p.contains(n.activeElement)).toBe(!0)),o(p.id).toBeTruthy(),o(i(p).getAllByRole("option")).toHaveLength(7),o(n.querySelectorAll('[role="menu"], [role="datepicker"]')).toHaveLength(0),await F.click(i(p).getByRole("option",{name:"Spesifiser dato ..."}));const h=await i(m).findByRole("button",{name:"Tilbake"});await f(()=>o(h).toHaveFocus()),await F.click(h),await f(()=>o(i(m).getByRole("listbox").contains(n.activeElement)).toBe(!0))},"play")};s.__docgenInfo={description:"",methods:[],displayName:"Datepicker"};l.__docgenInfo={description:"",methods:[],displayName:"RemovableDatepicker"};c.__docgenInfo={description:"",methods:[],displayName:"CustomName"};const Ft=["Datepicker","RemovableDatepicker","CustomName","FocusFollowsTheView"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  const inboxFilter = useInboxFilter({
    filters: [{
      ...timeFilter,
      as: SelectDateFilter
    }],
    defaultFilterState: {}
  });
  return <div>
      <Toolbar>
        <ToolbarFilter {...inboxFilter} />
      </Toolbar>
      <hr />
      {JSON.stringify(inboxFilter.filterState)}
    </div>;
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
  const inboxFilter = useInboxFilter({
    filters: [{
      ...timeFilter,
      as: SelectDateFilter,
      removable: true
    }],
    defaultFilterState: {}
  });
  return <div>
      <Toolbar>
        <ToolbarFilter {...inboxFilter} />
      </Toolbar>
      <hr />
      {JSON.stringify(inboxFilter.filterState)}
    </div>;
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
  const items = timeFilter.items.map(item => {
    return {
      ...item,
      name: 'date'
    };
  });
  const inboxFilter = useInboxFilter({
    filters: [{
      ...timeFilter,
      items,
      name: 'date',
      as: SelectDateFilter
    }],
    defaultFilterState: {}
  });
  return <div>
      <Toolbar>
        <ToolbarFilter {...inboxFilter} />
      </Toolbar>
      <hr />
      {JSON.stringify(inboxFilter.filterState)}
    </div>;
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Datepicker />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const button = await canvas.findByRole('button', {
      name: 'Dato ...: Tid'
    });
    expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button);
    const dialog = await within(doc.body).findByRole('dialog', {
      name: 'Dato ...'
    });
    expect(button).toHaveAttribute('aria-controls', dialog.id);
    const listbox = within(dialog).getByRole('listbox');
    await waitFor(() => expect(listbox.contains(doc.activeElement)).toBe(true));
    expect(listbox.id).toBeTruthy();
    expect(within(listbox).getAllByRole('option')).toHaveLength(7);
    expect(doc.querySelectorAll('[role="menu"], [role="datepicker"]')).toHaveLength(0);
    await userEvent.click(within(listbox).getByRole('option', {
      name: 'Spesifiser dato ...'
    }));
    const back = await within(dialog).findByRole('button', {
      name: 'Tilbake'
    });
    await waitFor(() => expect(back).toHaveFocus());
    await userEvent.click(back);
    await waitFor(() => expect(within(dialog).getByRole('listbox').contains(doc.activeElement)).toBe(true));
  }
}`,...d.parameters?.docs?.source}}};export{c as CustomName,s as Datepicker,d as FocusFollowsTheView,l as RemovableDatepicker,Ft as __namedExportsOrder,xt as default};
