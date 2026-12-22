var R=Object.defineProperty;var s=(n,d)=>R(n,"name",{value:d,configurable:!0});import{a8 as i}from"./iframe-BxCoyIs_.js";import{S as C}from"./ArrowRedo-BWgGhRfn.js";import{S as M}from"./EyeClosed-DjpFh1fg.js";import{S as q}from"./Archive-DH5dOZ4A.js";import{S as j}from"./Trash-DUyzJppA.js";import{S as P}from"./ClockDashed-rF2lrQBN.js";import{C as p}from"./ContextMenu-Cp9W1lxn.js";import{i as D}from"./inboxSearchResults-0JZn1HiT.js";import{S}from"./TeddyBear-nQ4VZe6-.js";import{L as k}from"./List-DjgQmpDs.js";import{L as v}from"./ListItem-DH9lwa_P.js";import{D as T}from"./DialogListItem-BLp-vxi9.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-BFkgQPbY.js";import"./useDropdownMenuController-CKoWE0OF.js";import"./Tooltip-CpzW5bfS.js";import"./Heading-DfmWh6wM.js";import"./useHighlightedText-Qh0BUsG-.js";import"./SearchField-Ds2uNgy9.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-2-Zrn1Q1.js";import"./MenuListItem-CC3SIzxm.js";import"./MenuListDivider-DtyMISI_.js";import"./MenuItem-BbWwZaBH.js";import"./CheckboxUncheckedIcon-CjuPy8PH.js";import"./RadioUncheckedIcon-BqtOxfQS.js";import"./ItemMedia-CKSKVAgQ.js";import"./Avatar-B9LY_EYt.js";import"./AvatarGroup-DGXCFp-b.js";import"./ItemLabel-BitCzs0t.js";import"./ItemControls-CaDfuafy.js";import"./Badge-CO6Ai-nU.js";import"./ChevronRight-wZzul9rX.js";import"./FieldBase-C0bAuMr5.js";import"./Typography-Bj0Txfqu.js";import"./Field-Cwjek9b9.js";import"./Label-BqAjkkMF.js";import"./Input-DA5jXNk5.js";import"./useMenu-CLc_5E8k.js";import"./InformationSquare-C8OVTauH.js";import"./Dropdown-CryxYq4e.js";import"./dialogs-C4N730jK.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-KIk9g6RX.js";import"./AttachmentList-BxolSI_5.js";import"./File-jA9vKnFu.js";import"./HiddenItems-C0Lzw4Vv.js";import"./Section-DQdsCZWC.js";import"./Flex-B5PwQ_Hx.js";import"./TransmissionList-BXQyHg7T.js";import"./Transmission-5zznDyFt.js";import"./SeenByLog-THKqt7N5.js";import"./SeenByLogItem-DXBia0qW.js";import"./Byline-ChShR44s.js";import"./SeenByLogButton-D6018wEi.js";import"./Divider-Dxx7-PRW.js";import"./DialogActions-CcHVneIw.js";import"./ButtonGroup-CJoG3ITf.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ChevronUp-CZOlLW5l.js";import"./ChevronDown-DQl_8smq.js";import"./ItemBase-UcD-FqNh.js";import"./ItemLink-DfLhK99d.js";import"./DialogByline-_8yoqK6l.js";import"./DialogMetadata-BtVGteBp.js";import"./DialogStatus-BSe-Eijj.js";import"./Paperclip-BhJIEeNF.js";import"./Files-6oyRzX2X.js";import"./Checkmark-DrP3FXiG.js";import"./MetaBase-D3S_8KGT.js";import"./MetaItem-BgcHLx8t.js";import"./ProgressIcon-D3o_hnJl.js";const{expect:t,userEvent:e,waitFor:o,within:c}=__STORYBOOK_MODULE_TEST__,re={title:"Menu/ContextMenu",component:p,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:C,title:"Del og gi tilgang",onClick:s(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:M,title:"Marker som ny"},{id:"3",groupId:"2",icon:q,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:j,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:P,title:"Aktivitetslogg"}]}},b={args:{id:"context-menu-default"},play:s(async({canvasElement:n})=>{const d=c(n),l=c(document.body),r=s(()=>d.getByRole("button"),"getButton");await e.click(r());const m=await l.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(m.closest('[role="dialog"]')).toBeNull();const u=m.closest("[popover]");await t(u.matches(":popover-open")).toBe(!0),await t(u.matches(":modal")).toBe(!1),await t(r()).toHaveAttribute("aria-haspopup","menu"),await t(r()).toHaveAttribute("aria-expanded","true"),await t(r()).toHaveAttribute("aria-controls",m.id),await t(m).toHaveAttribute("aria-labelledby",r().id);const a=s(()=>document.activeElement,"activeItem");await o(()=>t(m.contains(document.activeElement)).toBe(!0)),await t(m).not.toHaveAttribute("aria-activedescendant"),await o(()=>t(a()).toHaveTextContent("Del og gi tilgang")),await t(a()).toHaveAttribute("role","menuitem"),await e.keyboard("{ArrowDown}"),await o(()=>t(a()).toHaveTextContent("Marker som ny")),await e.keyboard("{End}"),await o(()=>t(a()).toHaveTextContent("Aktivitetslogg")),await e.keyboard("{Home}"),await o(()=>t(a()).toHaveTextContent("Del og gi tilgang")),await e.keyboard("f"),await o(()=>t(a()).toHaveTextContent("Flytt til arkiv")),await e.keyboard("f"),await o(()=>t(a()).toHaveTextContent("Flytt til papirkurv")),await e.tab(),await o(()=>t(l.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(r()).toHaveFocus()),await e.click(r()),await l.findByRole("menu"),await e.keyboard("{Escape}"),await o(()=>t(l.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(r()).toHaveFocus()),await e.click(r()),await o(()=>t(l.getByRole("menu").contains(document.activeElement)).toBe(!0)),await e.keyboard(" "),await o(()=>t(l.queryByRole("menu")).not.toBeInTheDocument()),await e.click(r()),await e.click(n),await t(l.queryByRole("menu")).not.toBeInTheDocument(),await e.click(r());const g=l.getByText("Flytt til arkiv");await e.click(g),await t(l.queryByRole("menu")).not.toBeInTheDocument()},"play")},w={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:s(n=>i.jsxs(k,{children:[i.jsx(v,{title:"Heading from label",controls:i.jsx(p,{...n,id:"menu-label",label:"Skattemelding 2024"})}),i.jsx(v,{title:"Heading from heading",controls:i.jsx(p,{...n,id:"menu-heading",label:"Skattemelding 2024",heading:"Valg for meldingen"})}),i.jsx(v,{title:"Fallback heading",controls:i.jsx(p,{...n,id:"menu-fallback"})})]}),"render"),play:s(async({canvasElement:n})=>{const d=n.ownerDocument,l=c(d.body),r=s(B=>d.getElementById(`${B}-trigger`),"getButton"),m=s(async B=>{const F=await l.findByRole("dialog",{name:B});return await Promise.all(F.getAnimations().map(L=>L.finished)),F},"findSheet");await t(window.innerWidth).toBeLessThan(1024);const u=s(()=>r("menu-label"),"button");await t(u()).toHaveAttribute("aria-haspopup","dialog"),await e.click(u());const a=await m("Skattemelding 2024");await t(a.tagName).toBe("DIALOG"),await t(a.matches(":modal")).toBe(!0),await t(a).toHaveAttribute("data-placement","bottom"),await t(u()).toHaveAttribute("aria-controls",a.id),await t(c(a).getByRole("heading",{name:"Skattemelding 2024"})).toBeVisible(),await t(c(a).queryByRole("menu")).toBeNull(),await t(c(a).queryByRole("menuitem")).toBeNull(),await t(c(a).getAllByRole("listitem")).toHaveLength(5),await t(c(a).getByRole("button",{name:"Del og gi tilgang"})).toBeVisible(),await t(a.querySelector('[data-active="true"]')).toBeNull();const g=c(a).getByRole("button",{name:/Lukk|Close/});await o(()=>t(g).toHaveFocus()),await e.keyboard("{ArrowDown}"),await t(g).toHaveFocus(),await t(a.querySelector('[data-active="true"]')).toBeNull(),await e.tab(),await t(c(a).getByRole("button",{name:"Del og gi tilgang"})).toHaveFocus(),await e.click(g),await o(()=>t(u()).toHaveAttribute("aria-expanded","false")),await t(a.matches(":modal")).toBe(!1),await o(()=>t(u()).toHaveFocus());const f=s(()=>r("menu-heading"),"overridden");await e.click(f());const H=await m("Valg for meldingen");await e.click(c(H).getByText("Flytt til arkiv")),await o(()=>t(f()).toHaveAttribute("aria-expanded","false")),await t(H.matches(":modal")).toBe(!1);const x=s(()=>r("menu-fallback"),"fallback");await e.click(x());const E=await m(/^(Meny|Menu)$/),A={clientX:10,clientY:10};await e.pointer([{keys:"[MouseLeft>]",target:E,coords:A},{keys:"[/MouseLeft]",target:E,coords:A}]),await o(()=>t(x()).toHaveAttribute("aria-expanded","false")),await o(()=>t(x()).toHaveFocus()),n.tabIndex=-1,n.focus(),u().click();const I=await m("Skattemelding 2024");await t(u()).not.toHaveFocus(),c(I).getByRole("button",{name:/^(Lukk|Close)$/}).click(),await o(()=>t(u()).toHaveFocus()),n.removeAttribute("tabindex")},"play")},h={render:s(n=>i.jsxs(k,{children:[i.jsx(v,{title:"As badge",icon:S,linkIcon:!0,badge:i.jsx(p,{...n,placement:"right",id:"menu-1"})}),i.jsx(v,{title:"As controls",icon:S,controls:i.jsx(p,{...n,placement:"right",id:"menu-2"})})]}),"render")},y={render:s(n=>{const d=D.items[0],l=D.items[1];return i.jsxs(k,{children:[i.jsx(T,{...d,controls:i.jsx(p,{...n,placement:"right",id:"menu-1"})}),i.jsx(T,{...l,controls:i.jsx(p,{...n,placement:"right",id:"menu-2"})})]})},"render")},se=["Default","BottomSheetOnMobile","ListControls","DialogControls"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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

    // Safari doesn't focus a button when it is pressed, so focus stays on a container such as <main>,
    // and the dialog gives focus back to that container when it closes. Focus still returns to «…».
    canvasElement.tabIndex = -1;
    canvasElement.focus();
    button().click();
    const safariSheet = await findSheet('Skattemelding 2024');
    await expect(button()).not.toHaveFocus();
    within(safariSheet).getByRole('button', {
      name: /^(Lukk|Close)$/
    }).click();
    await waitFor(() => expect(button()).toHaveFocus());
    canvasElement.removeAttribute('tabindex');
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
}`,...y.parameters?.docs?.source}}};export{w as BottomSheetOnMobile,b as Default,y as DialogControls,h as ListControls,se as __namedExportsOrder,re as default};
