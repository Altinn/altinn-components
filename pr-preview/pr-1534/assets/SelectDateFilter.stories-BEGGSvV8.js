var S=Object.defineProperty;var a=(e,r)=>S(e,"name",{value:r,configurable:!0});import{a8 as t}from"./iframe-C2Q_LPYE.js";import{S as b}from"./SelectDateFilter-Do9JTbTa.js";import{t as u}from"./example.data-De8t3ndk.js";import{a as v}from"./example.hooks-B6VBFNZj.js";import{T as g,a as w}from"./Toolbar-Bhcy5wU5.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-CfxghX8W.js";import"./MenuItem-BLxol1_t.js";import"./CheckboxUncheckedIcon-pdzJSB-x.js";import"./RadioUncheckedIcon-BPAV7j2w.js";import"./ItemMedia-CuHxQThG.js";import"./Avatar-BYZtQsms.js";import"./AvatarGroup-B1Ncu5np.js";import"./ItemLabel-Dgfu3sdN.js";import"./Heading-BDUMQEC5.js";import"./useHighlightedText-ByuTSiup.js";import"./ItemControls-T0Bic9HU.js";import"./Badge-Cf97-GMa.js";import"./Tooltip-CrV-juEC.js";import"./ChevronRight-DYTi8OSu.js";import"./ArrowUndo-E6vDR9mo.js";import"./MenuListDivider-HcAqsnL5.js";import"./Fieldset-Di10srQ8.js";import"./Field-B4n1d1Le.js";import"./Label-mCY3HHH5.js";import"./Input-DSYzzJrp.js";import"./SearchField-BR1d-ZAt.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DKc3cXeZ.js";import"./FieldBase-CsDqjFV-.js";import"./Typography-DsqxghWf.js";import"./useMenu-C_wwKOmU.js";import"./InformationSquare-Cg9-DvHn.js";import"./Paperclip-B61XkbTB.js";import"./Eye-XkM1QOQH.js";import"./MenuHamburger-B2KLB_ky.js";import"./useDropdownMenuController-Dpe8Tluq.js";import"./useIsDesktop-DTBTz6bQ.js";import"./Dropdown-CDHmSCAm.js";import"./Plus-DD_wLgfd.js";import"./ButtonGroup-pk9klUdd.js";import"./ButtonGroupDivider-BDVQ447q.js";import"./ChevronUpDown-CKKMO8cQ.js";import"./ToolbarMenu-B5OGrJpW.js";import"./ToolbarSearch-DktaEvp3.js";const{expect:o,userEvent:F,waitFor:f,within:i}=__STORYBOOK_MODULE_TEST__,xt={title:"Toolbar/SelectDateFilter",component:b,parameters:{},args:{}},s=a(()=>{const e=v({filters:[{...u,as:b}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"Datepicker"),l=a(()=>{const e=v({filters:[{...u,as:b,removable:!0}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"RemovableDatepicker"),c=a(()=>{const e=u.items.map(n=>({...n,name:"date"})),r=v({filters:[{...u,items:e,name:"date",as:b}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...r})}),t.jsx("hr",{}),JSON.stringify(r.filterState)]})},"CustomName"),d={parameters:{screenshot:{skip:!0}},render:a(()=>t.jsx(s,{}),"render"),play:a(async({canvasElement:e})=>{const r=i(e),n=e.ownerDocument,x=await r.findByRole("button",{name:"Dato ...: Tid"});o(x).toHaveAttribute("aria-haspopup","dialog"),await F.click(x);const m=await i(n.body).findByRole("dialog",{name:"Dato ..."});o(x).toHaveAttribute("aria-controls",m.id);const p=i(m).getByRole("listbox");await f(()=>o(p.contains(n.activeElement)).toBe(!0)),o(p.id).toBeTruthy(),o(i(p).getAllByRole("option")).toHaveLength(7),o(n.querySelectorAll('[role="menu"], [role="datepicker"]')).toHaveLength(0),await F.click(i(p).getByRole("option",{name:"Spesifiser dato ..."}));const h=await i(m).findByRole("button",{name:"Tilbake"});await f(()=>o(h).toHaveFocus()),await F.click(h),await f(()=>o(i(m).getByRole("listbox").contains(n.activeElement)).toBe(!0))},"play")};s.__docgenInfo={description:"",methods:[],displayName:"Datepicker"};l.__docgenInfo={description:"",methods:[],displayName:"RemovableDatepicker"};c.__docgenInfo={description:"",methods:[],displayName:"CustomName"};const Ft=["Datepicker","RemovableDatepicker","CustomName","FocusFollowsTheView"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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
