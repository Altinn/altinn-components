var k=Object.defineProperty;var s=(t,r)=>k(t,"name",{value:r,configurable:!0});import{a8 as e}from"./iframe-CPORVPK8.js";import{S as f}from"./SelectDateFilter-BXd5s8Ov.js";import{t as y}from"./example.data-DAWfkb7_.js";import{a as v}from"./example.hooks-D-mwtfF-.js";import{T as F,a as g}from"./Toolbar-CCCXtgVH.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-CCxAdjBk.js";import"./MenuItem-xZUqruUB.js";import"./CheckboxUncheckedIcon-CAfYvaqf.js";import"./RadioUncheckedIcon-VQ154gOV.js";import"./ItemMedia-QEOLLv-5.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./ItemLabel-Bt-oP6Lw.js";import"./Heading-BaVk7fgW.js";import"./useHighlightedText-DZMnP7Ga.js";import"./ItemControls-B_hKk4pk.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./ChevronRight-B3aTFaX6.js";import"./ArrowUndo-D8SJ2HIv.js";import"./MenuListDivider-HYp2ZsUB.js";import"./Fieldset-BSclMhUE.js";import"./Field-BNuI9Ygy.js";import"./Label-CbefJ57X.js";import"./Input-TVY7jdwj.js";import"./formatDateRange-Da_SbIi6.js";import"./SearchField-BJ1FRK4R.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DYrOsvRO.js";import"./FieldBase-BTuCbr1j.js";import"./Typography-Br8UBFzc.js";import"./useMenu-ClkFUWOv.js";import"./InformationSquare-wr03nNe7.js";import"./Paperclip-B9evdnqS.js";import"./Eye-rpH7RNJ8.js";import"./MenuHamburger-BzVKTcOf.js";import"./useIsDesktop-CMDeFUCI.js";import"./useDropdownMenuController-C8jVEN-m.js";import"./Dropdown-DjL3XHdx.js";import"./Plus-C7xCcN6D.js";import"./ButtonGroup-B6VmL4b1.js";import"./ButtonGroupDivider-C0YaEVLG.js";import"./ChevronUpDown-66spc53G.js";import"./ToolbarMenu-BY4Hppvq.js";import"./ToolbarSearch-CnAavUtn.js";const{expect:o,userEvent:d,waitFor:w,within:n}=__STORYBOOK_MODULE_TEST__,xt={title:"Toolbar/SelectDateFilter",component:f,parameters:{},args:{}},c=s(()=>{const t=v({filters:[{...y,as:f}],defaultFilterState:{}});return e.jsxs("div",{children:[e.jsx(F,{children:e.jsx(g,{...t})}),e.jsx("hr",{}),JSON.stringify(t.filterState)]})},"Datepicker"),u=s(()=>{const t=v({filters:[{...y,as:f,removable:!0}],defaultFilterState:{}});return e.jsxs("div",{children:[e.jsx(F,{children:e.jsx(g,{...t})}),e.jsx("hr",{}),JSON.stringify(t.filterState)]})},"RemovableDatepicker"),b=s(()=>{const t=y.items.map(i=>({...i,name:"date"})),r=v({filters:[{...y,items:t,name:"date",as:f}],defaultFilterState:{}});return e.jsxs("div",{children:[e.jsx(F,{children:e.jsx(g,{...r})}),e.jsx("hr",{}),JSON.stringify(r.filterState)]})},"CustomName"),p={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:s(()=>e.jsx(c,{}),"render"),play:s(async({canvasElement:t})=>{const r=n(t),i=t.ownerDocument;o(window.innerWidth).toBeLessThan(1024),await d.click(await r.findByRole("button",{name:"Dato ...: Tid"}));const a=await n(i.body).findByRole("dialog",{name:"Dato ..."});await d.click(n(a).getByRole("button",{name:"Spesifiser dato ..."}));const m=await n(a).findByRole("button",{name:"Tilbake"});await w(()=>o(m).toHaveFocus());const l=d.setup();await l.keyboard("{Enter>}"),await w(()=>{const[h]=n(a).getAllByRole("listitem");o(h.contains(i.activeElement)).toBe(!0)}),await l.keyboard("{/Enter}"),o(a.matches(":modal")).toBe(!0),o(a.querySelector("[aria-current]")).toBeNull()},"play")},x={parameters:{screenshot:{skip:!0}},render:s(()=>e.jsx(c,{}),"render"),play:s(async({canvasElement:t})=>{const r=n(t),i=t.ownerDocument,a=await r.findByRole("button",{name:"Dato ...: Tid"});o(a).toHaveAttribute("aria-haspopup","dialog"),await d.click(a);const m=await n(i.body).findByRole("dialog",{name:"Dato ..."});o(a).toHaveAttribute("aria-controls",m.id);const l=n(m).getByRole("listbox");await w(()=>o(l.contains(i.activeElement)).toBe(!0)),o(l.id).toBeTruthy(),o(n(l).getAllByRole("option")).toHaveLength(7),o(i.querySelectorAll('[role="menu"], [role="datepicker"]')).toHaveLength(0),await d.click(n(l).getByRole("option",{name:"Spesifiser dato ..."}));const h=await n(m).findByRole("button",{name:"Tilbake"});await w(()=>o(h).toHaveFocus()),await d.click(h),await w(()=>o(n(m).getByRole("listbox").contains(i.activeElement)).toBe(!0))},"play")};c.__docgenInfo={description:"",methods:[],displayName:"Datepicker"};u.__docgenInfo={description:"",methods:[],displayName:"RemovableDatepicker"};b.__docgenInfo={description:"",methods:[],displayName:"CustomName"};const yt=["Datepicker","RemovableDatepicker","CustomName","FocusFollowsTheViewOnMobile","FocusFollowsTheView"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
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
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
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
}`,...u.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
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
}`,...b.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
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
    expect(window.innerWidth).toBeLessThan(1024);
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Dato ...: Tid'
    }));
    const dialog = await within(doc.body).findByRole('dialog', {
      name: 'Dato ...'
    });
    await userEvent.click(within(dialog).getByRole('button', {
      name: 'Spesifiser dato ...'
    }));
    const back = await within(dialog).findByRole('button', {
      name: 'Tilbake'
    });
    await waitFor(() => expect(back).toHaveFocus());

    // Focus moves while Enter is still down, and releasing it should not choose the first item.
    const user = userEvent.setup();
    await user.keyboard('{Enter>}');
    await waitFor(() => {
      const [firstItem] = within(dialog).getAllByRole('listitem');
      expect(firstItem.contains(doc.activeElement)).toBe(true);
    });
    await user.keyboard('{/Enter}');
    expect(dialog.matches(':modal')).toBe(true);
    expect(dialog.querySelector('[aria-current]')).toBeNull();
  }
}`,...p.parameters?.docs?.source},description:{story:"Below desktop width there are no arrow keys, so focus goes to the first item when the date form closes.",...p.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};export{b as CustomName,c as Datepicker,x as FocusFollowsTheView,p as FocusFollowsTheViewOnMobile,u as RemovableDatepicker,yt as __namedExportsOrder,xt as default};
