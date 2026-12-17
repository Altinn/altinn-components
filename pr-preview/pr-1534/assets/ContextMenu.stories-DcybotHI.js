var F=Object.defineProperty;var s=(i,d)=>F(i,"name",{value:d,configurable:!0});import{a8 as n}from"./iframe-CAAaziJe.js";import{S as I}from"./ArrowRedo-BCa1U5Ru.js";import{S as R}from"./EyeClosed-DCQBgPuZ.js";import{S as L}from"./Archive-CglQomeG.js";import{S}from"./Trash-CHNCdqQ-.js";import{S as C}from"./ClockDashed-DCDVpFk_.js";import{C as p}from"./ContextMenu-C_rsKeNp.js";import{i as E}from"./inboxSearchResults-Divf3Nd_.js";import{S as D}from"./TeddyBear-d3jX9U6T.js";import{L as x}from"./List-n8_GIVmZ.js";import{L as w}from"./ListItem-y8VzSKU_.js";import{D as A}from"./DialogListItem-DPArGm5z.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-D3SRciC_.js";import"./useDropdownMenuController-hnRK2Z9i.js";import"./Tooltip-BodCEiSC.js";import"./Heading-B6yUICpu.js";import"./useHighlightedText-D_pgxdaO.js";import"./SearchField-DvcktV41.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-xW4qx__m.js";import"./MenuListItem-BpPaYnXa.js";import"./MenuListDivider-BvNs-fgq.js";import"./MenuItem-DcmANMN0.js";import"./CheckboxUncheckedIcon-BQUgemmo.js";import"./RadioUncheckedIcon-ZVOQGOJ9.js";import"./ItemMedia-BHQcFyS6.js";import"./Avatar-DcxqhCqt.js";import"./AvatarGroup-B4M1xFOS.js";import"./ItemLabel-CgK4yhQs.js";import"./ItemControls-CxL0FHMI.js";import"./Badge-CgkfBtxH.js";import"./ChevronRight-BD6CsJFs.js";import"./FieldBase-Df3ldyKe.js";import"./Typography-LRbnna7P.js";import"./Field-BYw4vKO6.js";import"./Label-Bt85vxI4.js";import"./Input-dwLRjzZg.js";import"./useMenu-Bub3arbl.js";import"./InformationSquare-8hDusxul.js";import"./Dropdown-czOnSJbd.js";import"./dialogs-BSkfBilj.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-DJhgt-o9.js";import"./AttachmentList-DL-2h6Q6.js";import"./File-BfOUDklz.js";import"./HiddenItems-CjKSH7dD.js";import"./Section-ChOBpPNu.js";import"./Flex-D3V8aRtO.js";import"./TransmissionList-CmY4kEoa.js";import"./Transmission-DW0Bf7Js.js";import"./SeenByLog-DbqvSg8g.js";import"./SeenByLogItem-DPzhCHfX.js";import"./Byline-DEVGhC9c.js";import"./SeenByLogButton-Dr_hOCOt.js";import"./Divider-DGC2RrIH.js";import"./DialogActions-zUwhLZyp.js";import"./ButtonGroup-D1JW3iB3.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ChevronUp-DldFxaOh.js";import"./ChevronDown-CsEChLqM.js";import"./ItemBase-buBbv1eB.js";import"./ItemLink-BZYn9iLs.js";import"./DialogByline-CeYTNDYV.js";import"./DialogMetadata-B2Bub47L.js";import"./DialogStatus-BsJ3svLm.js";import"./Paperclip-BQg5navS.js";import"./Files-CpcNuwyC.js";import"./Checkmark-SKjaRZnH.js";import"./MetaBase-DSh4wzs5.js";import"./MetaItem-CZ7KRsWr.js";import"./ProgressIcon-DwW0trk3.js";const{expect:t,userEvent:e,waitFor:a,within:u}=__STORYBOOK_MODULE_TEST__,ae={title:"Menu/ContextMenu",component:p,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:I,title:"Del og gi tilgang",onClick:s(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:R,title:"Marker som ny"},{id:"3",groupId:"2",icon:L,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:S,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:C,title:"Aktivitetslogg"}]}},b={args:{id:"context-menu-default"},play:s(async({canvasElement:i})=>{const d=u(i),r=u(document.body),l=s(()=>d.getByRole("button"),"getButton");await e.click(l());const c=await r.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(c.closest('[role="dialog"]')).toBeNull();const o=c.closest("[popover]");await t(o.matches(":popover-open")).toBe(!0),await t(o.matches(":modal")).toBe(!1),await t(l()).toHaveAttribute("aria-haspopup","menu"),await t(l()).toHaveAttribute("aria-expanded","true"),await t(l()).toHaveAttribute("aria-controls",c.id),await t(c).toHaveAttribute("aria-labelledby",l().id);const m=s(()=>document.activeElement,"activeItem");await a(()=>t(c.contains(document.activeElement)).toBe(!0)),await t(c).not.toHaveAttribute("aria-activedescendant"),await a(()=>t(m()).toHaveTextContent("Del og gi tilgang")),await t(m()).toHaveAttribute("role","menuitem"),await e.keyboard("{ArrowDown}"),await a(()=>t(m()).toHaveTextContent("Marker som ny")),await e.keyboard("{End}"),await a(()=>t(m()).toHaveTextContent("Aktivitetslogg")),await e.keyboard("{Home}"),await a(()=>t(m()).toHaveTextContent("Del og gi tilgang")),await e.keyboard("f"),await a(()=>t(m()).toHaveTextContent("Flytt til arkiv")),await e.keyboard("f"),await a(()=>t(m()).toHaveTextContent("Flytt til papirkurv")),await e.tab(),await a(()=>t(r.queryByRole("menu")).not.toBeInTheDocument()),await a(()=>t(l()).toHaveFocus()),await e.click(l()),await r.findByRole("menu"),await e.keyboard("{Escape}"),await a(()=>t(r.queryByRole("menu")).not.toBeInTheDocument()),await a(()=>t(l()).toHaveFocus()),await e.click(l()),await a(()=>t(r.getByRole("menu").contains(document.activeElement)).toBe(!0)),await e.keyboard(" "),await a(()=>t(r.queryByRole("menu")).not.toBeInTheDocument()),await e.click(l()),await e.click(i),await t(r.queryByRole("menu")).not.toBeInTheDocument(),await e.click(l());const v=r.getByText("Flytt til arkiv");await e.click(v),await t(r.queryByRole("menu")).not.toBeInTheDocument()},"play")},g={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:s(i=>n.jsxs(x,{children:[n.jsx(w,{title:"Heading from label",controls:n.jsx(p,{...i,id:"menu-label",label:"Skattemelding 2024"})}),n.jsx(w,{title:"Heading from heading",controls:n.jsx(p,{...i,id:"menu-heading",label:"Skattemelding 2024",heading:"Valg for meldingen"})}),n.jsx(w,{title:"Fallback heading",controls:n.jsx(p,{...i,id:"menu-fallback"})})]}),"render"),play:s(async({canvasElement:i})=>{const d=i.ownerDocument,r=u(d.body),l=s(T=>d.getElementById(`${T}-trigger`),"getButton");await t(window.innerWidth).toBeLessThan(1024);const c=s(()=>l("menu-label"),"button");await t(c()).toHaveAttribute("aria-haspopup","dialog"),await e.click(c());const o=await r.findByRole("dialog",{name:"Skattemelding 2024"});await t(o.tagName).toBe("DIALOG"),await t(o.matches(":modal")).toBe(!0),await t(o).toHaveAttribute("data-placement","bottom"),await t(c()).toHaveAttribute("aria-controls",o.id),await t(u(o).getByRole("heading",{name:"Skattemelding 2024"})).toBeVisible(),await t(u(o).queryByRole("menu")).toBeNull(),await t(u(o).queryByRole("menuitem")).toBeNull(),await t(u(o).getAllByRole("listitem")).toHaveLength(5),await t(u(o).getByRole("button",{name:"Del og gi tilgang"})).toBeVisible(),await t(o.querySelector('[data-active="true"]')).toBeNull();const m=u(o).getByRole("button",{name:/Lukk|Close/});await a(()=>t(m).toHaveFocus()),await e.keyboard("{ArrowDown}"),await t(m).toHaveFocus(),await t(o.querySelector('[data-active="true"]')).toBeNull(),await e.tab(),await t(u(o).getByRole("button",{name:"Del og gi tilgang"})).toHaveFocus(),await e.click(m),await a(()=>t(c()).toHaveAttribute("aria-expanded","false")),await t(o.matches(":modal")).toBe(!1),await a(()=>t(c()).toHaveFocus());const v=s(()=>l("menu-heading"),"overridden");await e.click(v());const k=await r.findByRole("dialog",{name:"Valg for meldingen"});await e.click(u(k).getByText("Flytt til arkiv")),await a(()=>t(v()).toHaveAttribute("aria-expanded","false")),await t(k.matches(":modal")).toBe(!1);const B=s(()=>l("menu-fallback"),"fallback");await e.click(B());const f=await r.findByRole("dialog",{name:/^(Meny|Menu)$/}),H={clientX:10,clientY:10};await e.pointer([{keys:"[MouseLeft>]",target:f,coords:H},{keys:"[/MouseLeft]",target:f,coords:H}]),await a(()=>t(B()).toHaveAttribute("aria-expanded","false")),await a(()=>t(B()).toHaveFocus())},"play")},y={render:s(i=>n.jsxs(x,{children:[n.jsx(w,{title:"As badge",icon:D,linkIcon:!0,badge:n.jsx(p,{...i,placement:"right",id:"menu-1"})}),n.jsx(w,{title:"As controls",icon:D,controls:n.jsx(p,{...i,placement:"right",id:"menu-2"})})]}),"render")},h={render:s(i=>{const d=E.items[0],r=E.items[1];return n.jsxs(x,{children:[n.jsx(A,{...d,controls:n.jsx(p,{...i,placement:"right",id:"menu-1"})}),n.jsx(A,{...r,controls:n.jsx(p,{...i,placement:"right",id:"menu-2"})})]})},"render")},oe=["Default","BottomSheetOnMobile","ListControls","DialogControls"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
    await expect(window.innerWidth).toBeLessThan(1024);

    // The heading is the label, Tab moves between the actions, and the close button closes the sheet.
    const button = () => getButton('menu-label');
    await expect(button()).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button());
    const dialog = await body.findByRole('dialog', {
      name: 'Skattemelding 2024'
    });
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
    const overriddenDialog = await body.findByRole('dialog', {
      name: 'Valg for meldingen'
    });
    await userEvent.click(within(overriddenDialog).getByText('Flytt til arkiv'));
    await waitFor(() => expect(overridden()).toHaveAttribute('aria-expanded', 'false'));
    await expect(overriddenDialog.matches(':modal')).toBe(false);

    // Without a label or heading, the heading is «Meny», and a tap on the dimmed page above the sheet closes it.
    const fallback = () => getButton('menu-fallback');
    await userEvent.click(fallback());
    const fallbackDialog = await body.findByRole('dialog', {
      name: /^(Meny|Menu)$/
    });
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
}`,...g.parameters?.docs?.source},description:{story:`Below desktop width the menu opens as a bottom sheet (Designsystemet's Dialog) with a heading and a close button.
The actions are a plain list of buttons, reached with Tab, without arrow keys.`,...g.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...y.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...h.parameters?.docs?.source}}};export{g as BottomSheetOnMobile,b as Default,h as DialogControls,y as ListControls,oe as __namedExportsOrder,ae as default};
