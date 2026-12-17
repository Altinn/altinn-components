var R=Object.defineProperty;var l=(i,u)=>R(i,"name",{value:u,configurable:!0});import{a8 as n}from"./iframe-CXSTY4GO.js";import{S}from"./ArrowRedo-Vb_lSwYL.js";import{S as C}from"./EyeClosed-DCROi-aQ.js";import{S as M}from"./Archive-DYnTIrWq.js";import{S as q}from"./Trash-_xrySjAw.js";import{S as j}from"./ClockDashed-CzUDmXmP.js";import{C as p}from"./ContextMenu-DvhN4mBz.js";import{i as T}from"./inboxSearchResults-CIhT3M8m.js";import{S as F}from"./TeddyBear-ILgaz7Lu.js";import{L as k}from"./List-Df7xrbxq.js";import{L as v}from"./ListItem-BU5wfQiz.js";import{D as I}from"./DialogListItem-CWt1yIqH.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-BwH1CXJ2.js";import"./useDropdownMenuController-BUYTvkVM.js";import"./Tooltip-jIhXyOsp.js";import"./Heading-J3v0ddBB.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./SearchField-Bo-Fkifi.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-FpbBNwO-.js";import"./MenuListItem-EMPSJ93W.js";import"./MenuListDivider-BTI4_pAi.js";import"./MenuItem-C-i-Xj0n.js";import"./CheckboxUncheckedIcon-J2Ngmh_Z.js";import"./RadioUncheckedIcon-o_FUBgxZ.js";import"./ItemMedia-DZQpd6Zi.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./ItemLabel-DBXSYi53.js";import"./ItemControls-C-u8W0D8.js";import"./Badge-BUHgBHff.js";import"./ChevronRight-DNV60ifM.js";import"./FieldBase-CVemBh0X.js";import"./Typography-Domm4JoP.js";import"./Field-CSEXIIXk.js";import"./Label-Dm5t9MNB.js";import"./Input-D70xpeYy.js";import"./useMenu-BQEAYqG9.js";import"./InformationSquare-B0wuiw1o.js";import"./Dropdown-Df5PcAFj.js";import"./dialogs-CoW5OImw.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-WLEgazms.js";import"./AttachmentList-Df_Wb3nP.js";import"./File-Bc1NjmvF.js";import"./HiddenItems-B9QVZ5yI.js";import"./Section-UjCOGCi1.js";import"./Flex-SE6cyl0R.js";import"./TransmissionList-D3jN1npc.js";import"./Transmission-Byr3_Qko.js";import"./SeenByLog-D6N5O10f.js";import"./SeenByLogItem-BbX1ANDC.js";import"./Byline-CscJKl1N.js";import"./SeenByLogButton-C3Chkmy_.js";import"./Divider-BAKhjsoZ.js";import"./DialogActions-CNT3JsiJ.js";import"./ButtonGroup-D5c3OPgb.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ChevronUp-DzEnaFut.js";import"./ChevronDown-D_S8fS_S.js";import"./ItemBase-CTxwLC9L.js";import"./ItemLink-V23lxbNF.js";import"./DialogByline-D4x8ty4u.js";import"./DialogMetadata-RIGc2ypH.js";import"./DialogStatus-BXqpY6Mp.js";import"./Paperclip-4bvWJScg.js";import"./Files-C5ZPqimr.js";import"./Checkmark-CVQRgDtH.js";import"./MetaBase-DgYMF0s-.js";import"./MetaItem-WkgfbJV9.js";import"./ProgressIcon-BHSYe_vU.js";const{expect:t,userEvent:e,waitFor:o,within:c}=__STORYBOOK_MODULE_TEST__,ie={title:"Menu/ContextMenu",component:p,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:S,title:"Del og gi tilgang",onClick:l(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:C,title:"Marker som ny"},{id:"3",groupId:"2",icon:M,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:q,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:j,title:"Aktivitetslogg"}]}},b={args:{id:"context-menu-default"},play:l(async({canvasElement:i})=>{const u=c(i),s=c(document.body),r=l(()=>u.getByRole("button"),"getButton");await e.click(r());const m=await s.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(m.closest('[role="dialog"]')).toBeNull();const d=m.closest("[popover]");await t(d.matches(":popover-open")).toBe(!0),await t(d.matches(":modal")).toBe(!1),await t(r()).toHaveAttribute("aria-haspopup","menu"),await t(r()).toHaveAttribute("aria-expanded","true"),await t(r()).toHaveAttribute("aria-controls",m.id),await t(m).toHaveAttribute("aria-labelledby",r().id);const a=l(()=>document.activeElement,"activeItem");await o(()=>t(m.contains(document.activeElement)).toBe(!0)),await t(m).not.toHaveAttribute("aria-activedescendant"),await o(()=>t(a()).toHaveTextContent("Del og gi tilgang")),await t(a()).toHaveAttribute("role","menuitem"),await e.keyboard("{ArrowDown}"),await o(()=>t(a()).toHaveTextContent("Marker som ny")),await e.keyboard("{End}"),await o(()=>t(a()).toHaveTextContent("Aktivitetslogg")),await e.keyboard("{Home}"),await o(()=>t(a()).toHaveTextContent("Del og gi tilgang")),await e.keyboard("f"),await o(()=>t(a()).toHaveTextContent("Flytt til arkiv")),await e.keyboard("f"),await o(()=>t(a()).toHaveTextContent("Flytt til papirkurv")),await e.tab(),await o(()=>t(s.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(r()).toHaveFocus()),await e.click(r()),await s.findByRole("menu"),await e.keyboard("{Escape}"),await o(()=>t(s.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(r()).toHaveFocus()),await e.click(r()),await o(()=>t(s.getByRole("menu").contains(document.activeElement)).toBe(!0)),await e.keyboard(" "),await o(()=>t(s.queryByRole("menu")).not.toBeInTheDocument()),await e.click(r()),await e.click(i),await t(s.queryByRole("menu")).not.toBeInTheDocument(),await e.click(r());const g=s.getByText("Flytt til arkiv");await e.click(g),await t(s.queryByRole("menu")).not.toBeInTheDocument()},"play")},w={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:l(i=>n.jsxs(k,{children:[n.jsx(v,{title:"Heading from label",controls:n.jsx(p,{...i,id:"menu-label",label:"Skattemelding 2024"})}),n.jsx(v,{title:"Heading from heading",controls:n.jsx(p,{...i,id:"menu-heading",label:"Skattemelding 2024",heading:"Valg for meldingen"})}),n.jsx(v,{title:"Fallback heading",controls:n.jsx(p,{...i,id:"menu-fallback"})})]}),"render"),play:l(async({canvasElement:i})=>{const u=i.ownerDocument,s=c(u.body),r=l(B=>u.getElementById(`${B}-trigger`),"getButton"),m=l(async B=>{const A=await s.findByRole("dialog",{name:B});return await Promise.all(A.getAnimations().map(L=>L.finished)),A},"findSheet");await t(window.innerWidth).toBeLessThan(1024);const d=l(()=>r("menu-label"),"button");await t(d()).toHaveAttribute("aria-haspopup","dialog"),await e.click(d());const a=await m("Skattemelding 2024");await t(a.tagName).toBe("DIALOG"),await t(a.matches(":modal")).toBe(!0),await t(a).toHaveAttribute("data-placement","bottom"),await t(d()).toHaveAttribute("aria-controls",a.id),await t(c(a).getByRole("heading",{name:"Skattemelding 2024"})).toBeVisible(),await t(c(a).queryByRole("menu")).toBeNull(),await t(c(a).queryByRole("menuitem")).toBeNull(),await t(c(a).getAllByRole("listitem")).toHaveLength(5),await t(c(a).getByRole("button",{name:"Del og gi tilgang"})).toBeVisible(),await t(a.querySelector('[data-active="true"]')).toBeNull();const g=c(a).getByRole("button",{name:/Lukk|Close/});await o(()=>t(g).toHaveFocus()),await e.keyboard("{ArrowDown}"),await t(g).toHaveFocus(),await t(a.querySelector('[data-active="true"]')).toBeNull(),await e.tab(),await t(c(a).getByRole("button",{name:"Del og gi tilgang"})).toHaveFocus(),await e.click(g),await o(()=>t(d()).toHaveAttribute("aria-expanded","false")),await t(a.matches(":modal")).toBe(!1),await o(()=>t(d()).toHaveFocus());const f=l(()=>r("menu-heading"),"overridden");await e.click(f());const H=await m("Valg for meldingen");await e.click(c(H).getByText("Flytt til arkiv")),await o(()=>t(f()).toHaveAttribute("aria-expanded","false")),await t(H.matches(":modal")).toBe(!1);const x=l(()=>r("menu-fallback"),"fallback");await e.click(x());const E=await m(/^(Meny|Menu)$/),D={clientX:10,clientY:10};await e.pointer([{keys:"[MouseLeft>]",target:E,coords:D},{keys:"[/MouseLeft]",target:E,coords:D}]),await o(()=>t(x()).toHaveAttribute("aria-expanded","false")),await o(()=>t(x()).toHaveFocus())},"play")},h={render:l(i=>n.jsxs(k,{children:[n.jsx(v,{title:"As badge",icon:F,linkIcon:!0,badge:n.jsx(p,{...i,placement:"right",id:"menu-1"})}),n.jsx(v,{title:"As controls",icon:F,controls:n.jsx(p,{...i,placement:"right",id:"menu-2"})})]}),"render")},y={render:l(i=>{const u=T.items[0],s=T.items[1];return n.jsxs(k,{children:[n.jsx(I,{...u,controls:n.jsx(p,{...i,placement:"right",id:"menu-1"})}),n.jsx(I,{...s,controls:n.jsx(p,{...i,placement:"right",id:"menu-2"})})]})},"render")},re=["Default","BottomSheetOnMobile","ListControls","DialogControls"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'context-menu-default'
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    // open the context menu
    const canvas = within(canvasElement);
    // menu items are rendered via a React portal into document.body
    const body = within(document.body);
    // the button is rendered anew when the menu opens and closes, so look it up each time
    const getButton = () => canvas.getByRole('button');
    await userEvent.click(getButton());
    const menu = await body.findByRole('menu');
    await expect(document.querySelectorAll('[role="menu"]')).toHaveLength(1);
    await expect(menu.closest('[role="dialog"]')).toBeNull();
    const panel = menu.closest('[popover]') as HTMLElement;
    await expect(panel.matches(':popover-open')).toBe(true);
    await expect(panel.matches(':modal')).toBe(false);
    await expect(getButton()).toHaveAttribute('aria-haspopup', 'menu');
    await expect(getButton()).toHaveAttribute('aria-expanded', 'true');
    await expect(getButton()).toHaveAttribute('aria-controls', menu.id);
    await expect(menu).toHaveAttribute('aria-labelledby', getButton().id);
    const activeItem = () => document.activeElement as HTMLElement;
    await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true));
    await expect(menu).not.toHaveAttribute('aria-activedescendant');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Del og gi tilgang'));
    await expect(activeItem()).toHaveAttribute('role', 'menuitem');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Marker som ny'));
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Aktivitetslogg'));
    await userEvent.keyboard('{Home}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Del og gi tilgang'));
    await userEvent.keyboard('f');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Flytt til arkiv'));
    await userEvent.keyboard('f');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Flytt til papirkurv'));
    await userEvent.tab();
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    await waitFor(() => expect(getButton()).toHaveFocus());
    await userEvent.click(getButton());
    await body.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    await waitFor(() => expect(getButton()).toHaveFocus());
    await userEvent.click(getButton());
    await waitFor(() => expect(body.getByRole('menu').contains(document.activeElement)).toBe(true));
    await userEvent.keyboard(' ');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());

    // open the context menu again and close by clicking outside
    await userEvent.click(getButton());
    await userEvent.click(canvasElement);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();

    // open the context menu again and select an item
    await userEvent.click(getButton());
    const item = body.getByText('Flytt til arkiv');
    await userEvent.click(item);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();
  }
}`,...b.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
  render: (args: ContextMenuProps) => <List>
      <ListItem title="Heading from label" controls={<ContextMenu {...args} id="menu-label" label="Skattemelding 2024" />} />
      <ListItem title="Heading from heading" controls={<ContextMenu {...args} id="menu-heading" label="Skattemelding 2024" heading="Valg for meldingen" />} />
      <ListItem title="Fallback heading" controls={<ContextMenu {...args} id="menu-fallback" />} />
    </List>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    const body = within(doc.body);
    // The button is rendered anew when the menu opens and closes, so it is looked up each time.
    const getButton = (id: string) => doc.getElementById(\`\${id}-trigger\`) as HTMLElement;
    // The sheet fades in from opacity 0, so it counts as hidden until its animation has finished.
    const findSheet = async (name: string | RegExp) => {
      const sheet = await body.findByRole('dialog', {
        name
      });
      await Promise.all(sheet.getAnimations().map(animation => animation.finished));
      return sheet;
    };
    await expect(window.innerWidth).toBeLessThan(1024);

    // The heading is the label, Tab moves between the actions, and the close button closes the sheet.
    const button = () => getButton('menu-label');
    await expect(button()).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button());
    const dialog = await findSheet('Skattemelding 2024');
    await expect(dialog.tagName).toBe('DIALOG');
    await expect(dialog.matches(':modal')).toBe(true);
    await expect(dialog).toHaveAttribute('data-placement', 'bottom');
    await expect(button()).toHaveAttribute('aria-controls', dialog.id);
    await expect(within(dialog).getByRole('heading', {
      name: 'Skattemelding 2024'
    })).toBeVisible();

    // A plain list of buttons: no menu roles, and no item marked as active.
    await expect(within(dialog).queryByRole('menu')).toBeNull();
    await expect(within(dialog).queryByRole('menuitem')).toBeNull();
    await expect(within(dialog).getAllByRole('listitem')).toHaveLength(5);
    await expect(within(dialog).getByRole('button', {
      name: 'Del og gi tilgang'
    })).toBeVisible();
    await expect(dialog.querySelector('[data-active="true"]')).toBeNull();

    // The dialog puts focus on its close button. Arrow keys do nothing, Tab moves to the first action.
    const closeButton = within(dialog).getByRole('button', {
      name: /Lukk|Close/
    });
    await waitFor(() => expect(closeButton).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await expect(closeButton).toHaveFocus();
    await expect(dialog.querySelector('[data-active="true"]')).toBeNull();
    await userEvent.tab();
    await expect(within(dialog).getByRole('button', {
      name: 'Del og gi tilgang'
    })).toHaveFocus();
    await userEvent.click(closeButton);
    await waitFor(() => expect(button()).toHaveAttribute('aria-expanded', 'false'));
    await expect(dialog.matches(':modal')).toBe(false);
    await waitFor(() => expect(button()).toHaveFocus());

    // \`heading\` overrides the label, and choosing an item closes the sheet.
    const overridden = () => getButton('menu-heading');
    await userEvent.click(overridden());
    const overriddenDialog = await findSheet('Valg for meldingen');
    await userEvent.click(within(overriddenDialog).getByText('Flytt til arkiv'));
    await waitFor(() => expect(overridden()).toHaveAttribute('aria-expanded', 'false'));
    await expect(overriddenDialog.matches(':modal')).toBe(false);

    // Without a label or heading, the heading is «Meny», and a tap on the dimmed page above the sheet closes it.
    const fallback = () => getButton('menu-fallback');
    await userEvent.click(fallback());
    const fallbackDialog = await findSheet(/^(Meny|Menu)$/);
    const abovePanel = {
      clientX: 10,
      clientY: 10
    };
    await userEvent.pointer([{
      keys: '[MouseLeft>]',
      target: fallbackDialog,
      coords: abovePanel
    }, {
      keys: '[/MouseLeft]',
      target: fallbackDialog,
      coords: abovePanel
    }]);
    await waitFor(() => expect(fallback()).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(fallback()).toHaveFocus());
    // A synthetic Escape does not reach the native dialog, so Escape is not checked here.
  }
}`,...w.parameters?.docs?.source},description:{story:`Below desktop width the menu opens as a bottom sheet (Designsystemet's Dialog) with a heading and a close button.
The actions are a plain list of buttons, reached with Tab, without arrow keys.`,...w.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...y.parameters?.docs?.source}}};export{w as BottomSheetOnMobile,b as Default,y as DialogControls,h as ListControls,re as __namedExportsOrder,ie as default};
