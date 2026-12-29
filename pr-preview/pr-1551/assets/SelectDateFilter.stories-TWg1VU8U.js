var k=Object.defineProperty;var s=(t,r)=>k(t,"name",{value:r,configurable:!0});import{a8 as e}from"./iframe-JXjuslO6.js";import{S as f}from"./SelectDateFilter-padj5cI3.js";import{t as y}from"./example.data-CL507DUd.js";import{a as v}from"./example.hooks-DeJv44Vi.js";import{T as F,a as g}from"./Toolbar-DSm4Fn7s.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-DA7uA8Ss.js";import"./MenuItem-DKGeMo2I.js";import"./CheckboxUncheckedIcon-B5VU4pxW.js";import"./RadioUncheckedIcon-CcE5aUYM.js";import"./ItemMedia-DEvg5-Jn.js";import"./Avatar-C9p6tSQ6.js";import"./AvatarGroup-FW6nVCDc.js";import"./ItemLabel-9kK1hOeM.js";import"./Heading-D3a_4i8V.js";import"./useHighlightedText-D6WNaydW.js";import"./ItemControls-DqFrv48F.js";import"./Badge-NuUoPkqU.js";import"./Tooltip-BgIsr9PA.js";import"./ChevronRight-DoLJ3KTI.js";import"./ArrowUndo-CfO72vUg.js";import"./MenuListDivider-V3rUubFg.js";import"./Fieldset-B6JZiTLU.js";import"./Field-BDczon56.js";import"./Label-D-P0z4oY.js";import"./Input-DeNiUCHa.js";import"./formatDateRange-Da_SbIi6.js";import"./SearchField-Xq5gtN97.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DBle2dXn.js";import"./FieldBase-B5Q1vyIU.js";import"./Typography-JGGV451W.js";import"./useMenu-BMMDuDj9.js";import"./InformationSquare-D2dqly8P.js";import"./Paperclip-rBVL6sJR.js";import"./Eye-J3rSUIV0.js";import"./MenuHamburger-CvW5YFXG.js";import"./useIsDesktop-Bce6JmOo.js";import"./useDropdownMenuController-BcmrWzF7.js";import"./Dropdown-DR668DZI.js";import"./Plus-ClLCNCPE.js";import"./ButtonGroup-C94HiW8A.js";import"./ButtonGroupDivider-BbRE0oQU.js";import"./ChevronUpDown-C2HbbWsx.js";import"./ToolbarMenu-CZat_Dve.js";import"./ToolbarSearch-CcT8w_8D.js";const{expect:o,userEvent:d,waitFor:w,within:n}=__STORYBOOK_MODULE_TEST__,xt={title:"Toolbar/SelectDateFilter",component:f,parameters:{},args:{}},c=s(()=>{const t=v({filters:[{...y,as:f}],defaultFilterState:{}});return e.jsxs("div",{children:[e.jsx(F,{children:e.jsx(g,{...t})}),e.jsx("hr",{}),JSON.stringify(t.filterState)]})},"Datepicker"),u=s(()=>{const t=v({filters:[{...y,as:f,removable:!0}],defaultFilterState:{}});return e.jsxs("div",{children:[e.jsx(F,{children:e.jsx(g,{...t})}),e.jsx("hr",{}),JSON.stringify(t.filterState)]})},"RemovableDatepicker"),b=s(()=>{const t=y.items.map(i=>({...i,name:"date"})),r=v({filters:[{...y,items:t,name:"date",as:f}],defaultFilterState:{}});return e.jsxs("div",{children:[e.jsx(F,{children:e.jsx(g,{...r})}),e.jsx("hr",{}),JSON.stringify(r.filterState)]})},"CustomName"),p={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:s(()=>e.jsx(c,{}),"render"),play:s(async({canvasElement:t})=>{const r=n(t),i=t.ownerDocument;o(window.innerWidth).toBeLessThan(1024),await d.click(await r.findByRole("button",{name:"Dato ...: Tid"}));const a=await n(i.body).findByRole("dialog",{name:"Dato ..."});await d.click(n(a).getByRole("button",{name:"Spesifiser dato ..."}));const m=await n(a).findByRole("button",{name:"Tilbake"});await w(()=>o(m).toHaveFocus());const l=d.setup();await l.keyboard("{Enter>}"),await w(()=>{const[h]=n(a).getAllByRole("listitem");o(h.contains(i.activeElement)).toBe(!0)}),await l.keyboard("{/Enter}"),o(a.matches(":modal")).toBe(!0),o(a.querySelector("[aria-current]")).toBeNull()},"play")},x={parameters:{screenshot:{skip:!0}},render:s(()=>e.jsx(c,{}),"render"),play:s(async({canvasElement:t})=>{const r=n(t),i=t.ownerDocument,a=await r.findByRole("button",{name:"Dato ...: Tid"});o(a).toHaveAttribute("aria-haspopup","dialog"),await d.click(a);const m=await n(i.body).findByRole("dialog",{name:"Dato ..."});o(a).toHaveAttribute("aria-controls",m.id);const l=n(m).getByRole("listbox");await w(()=>o(l.contains(i.activeElement)).toBe(!0)),o(l.id).toBeTruthy(),o(n(l).getAllByRole("option")).toHaveLength(7),o(i.querySelectorAll('[role="menu"], [role="datepicker"]')).toHaveLength(0),await d.click(n(l).getByRole("option",{name:"Spesifiser dato ..."}));const h=await n(m).findByRole("button",{name:"Tilbake"});await w(()=>o(h).toHaveFocus()),await d.click(h),await w(()=>o(n(m).getByRole("listbox").contains(i.activeElement)).toBe(!0))},"play")};c.__docgenInfo={description:"",methods:[],displayName:"Datepicker"};u.__docgenInfo={description:"",methods:[],displayName:"RemovableDatepicker"};b.__docgenInfo={description:"",methods:[],displayName:"CustomName"};const yt=["Datepicker","RemovableDatepicker","CustomName","FocusFollowsTheViewOnMobile","FocusFollowsTheView"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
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
