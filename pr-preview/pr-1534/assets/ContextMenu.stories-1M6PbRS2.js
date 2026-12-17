var L=Object.defineProperty;var s=(n,m)=>L(n,"name",{value:m,configurable:!0});import{a8 as o}from"./iframe-5yZXLsCU.js";import{S as F}from"./ArrowRedo-D7wpbytM.js";import{S as C}from"./EyeClosed-ki3k3zAY.js";import{S as R}from"./Archive-DIKYk-aR.js";import{S as M}from"./Trash-BAS-m6nX.js";import{S}from"./ClockDashed-DmoJbrTD.js";import{C as u}from"./ContextMenu-9ntdD3rM.js";import{i as I}from"./inboxSearchResults-BeYR67jD.js";import{S as D}from"./TeddyBear-BiJ7iR_u.js";import{L as k}from"./List-DDIB6PLQ.js";import{L as w}from"./ListItem-BmPo1MrQ.js";import{D as T}from"./DialogListItem-w0eKVPcE.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-DXEW7t5u.js";import"./useDropdownMenuController-DIwAbigr.js";import"./Tooltip-gglAaqp1.js";import"./SearchField-vNKW2N4-.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C1X3QZ4I.js";import"./MenuListItem-I9czK1bA.js";import"./MenuListDivider-rsWtrxQK.js";import"./MenuItem-C6shhSTl.js";import"./CheckboxUncheckedIcon-CVXZl9zj.js";import"./RadioUncheckedIcon-D8tTBzt1.js";import"./ItemMedia-Cdo595oZ.js";import"./Avatar-NMm3MqV9.js";import"./AvatarGroup-CQjVLjEX.js";import"./ItemLabel-BiPW6C0I.js";import"./Heading-Dn2N-Adq.js";import"./useHighlightedText-B44OQ3yR.js";import"./ItemControls-CKgypSVU.js";import"./Badge-DEzNzXo_.js";import"./ChevronRight-C4lcAH7c.js";import"./FieldBase-CZgeNdkP.js";import"./Typography-biBoiuDU.js";import"./Field-BCofbOvq.js";import"./Label-C__9-rRv.js";import"./Input-DbnvT-KQ.js";import"./useMenu-HAaFAGy9.js";import"./InformationSquare-ZM1GPCpz.js";import"./Dropdown-CQacEozE.js";import"./dialogs-C4UHoSiL.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-COU28m07.js";import"./AttachmentList-UpQcRy3L.js";import"./File-1XYXguLz.js";import"./HiddenItems-CGxFDbhb.js";import"./Section-BymQuMuL.js";import"./Flex-BeCcJi57.js";import"./TransmissionList-DpB3rADb.js";import"./Transmission-B9IEvODp.js";import"./SeenByLog-DwTcD8dN.js";import"./SeenByLogItem-CW0VG1no.js";import"./Byline-D0NZ0Y2u.js";import"./SeenByLogButton-BC0LOwur.js";import"./Divider-m4c30mxh.js";import"./DialogActions-C-MBoW9a.js";import"./ButtonGroup-C7zQTMQe.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ChevronUp-DNwqi_Ah.js";import"./ChevronDown-DLvSej3E.js";import"./ItemBase-CONKZxyd.js";import"./ItemLink-BR5JtAxg.js";import"./DialogByline-DmbeM-v3.js";import"./DialogMetadata-BQnsZ19f.js";import"./DialogStatus-Dg8mPZZl.js";import"./Paperclip-CsRIUwie.js";import"./Files-BJ_kYOGr.js";import"./Checkmark-libKK391.js";import"./MetaBase-BcctcnrR.js";import"./MetaItem-CuapRvjM.js";import"./ProgressIcon-BU5B_klb.js";const{expect:t,userEvent:e,waitFor:a,within:p}=__STORYBOOK_MODULE_TEST__,oe={title:"Menu/ContextMenu",component:u,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:F,title:"Del og gi tilgang",onClick:s(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:C,title:"Marker som ny"},{id:"3",groupId:"2",icon:R,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:M,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:S,title:"Aktivitetslogg"}]}},v={args:{id:"context-menu-default"},play:s(async({canvasElement:n})=>{const m=p(n),r=p(document.body),l=s(()=>m.getByRole("button"),"getButton");await e.click(l());const c=await r.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(c.closest('[role="dialog"]')).toBeNull();const d=c.closest("[popover]");await t(d.matches(":popover-open")).toBe(!0),await t(d.matches(":modal")).toBe(!1),await t(l()).toHaveAttribute("aria-haspopup","menu"),await t(l()).toHaveAttribute("aria-expanded","true"),await t(l()).toHaveAttribute("aria-controls",c.id),await t(c).toHaveAttribute("aria-labelledby",l().id);const i=s(()=>document.activeElement,"activeItem");await a(()=>t(c.contains(document.activeElement)).toBe(!0)),await t(c).not.toHaveAttribute("aria-activedescendant"),await a(()=>t(i()).toHaveTextContent("Del og gi tilgang")),await t(i()).toHaveAttribute("role","menuitem"),await e.keyboard("{ArrowDown}"),await a(()=>t(i()).toHaveTextContent("Marker som ny")),await e.keyboard("{End}"),await a(()=>t(i()).toHaveTextContent("Aktivitetslogg")),await e.keyboard("{Home}"),await a(()=>t(i()).toHaveTextContent("Del og gi tilgang")),await e.keyboard("f"),await a(()=>t(i()).toHaveTextContent("Flytt til arkiv")),await e.keyboard("f"),await a(()=>t(i()).toHaveTextContent("Flytt til papirkurv")),await e.tab(),await a(()=>t(r.queryByRole("menu")).not.toBeInTheDocument()),await a(()=>t(l()).toHaveFocus()),await e.click(l()),await r.findByRole("menu"),await e.keyboard("{Escape}"),await a(()=>t(r.queryByRole("menu")).not.toBeInTheDocument()),await a(()=>t(l()).toHaveFocus()),await e.click(l()),await a(()=>t(r.getByRole("menu").contains(document.activeElement)).toBe(!0)),await e.keyboard(" "),await a(()=>t(r.queryByRole("menu")).not.toBeInTheDocument()),await e.click(l()),await e.click(n),await t(r.queryByRole("menu")).not.toBeInTheDocument(),await e.click(l());const h=r.getByText("Flytt til arkiv");await e.click(h),await t(r.queryByRole("menu")).not.toBeInTheDocument()},"play")},g={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:s(n=>o.jsxs(k,{children:[o.jsx(w,{title:"Heading from label",controls:o.jsx(u,{...n,id:"menu-label",label:"Skattemelding 2024"})}),o.jsx(w,{title:"Heading from heading",controls:o.jsx(u,{...n,id:"menu-heading",label:"Skattemelding 2024",heading:"Valg for meldingen"})}),o.jsx(w,{title:"Fallback heading",controls:o.jsx(u,{...n,id:"menu-fallback"})})]}),"render"),play:s(async({canvasElement:n})=>{const m=n.ownerDocument,r=p(m.body),l=s(A=>m.getElementById(`${A}-trigger`),"getButton"),c=s(()=>m.activeElement,"activeItem");await t(window.innerWidth).toBeLessThan(1024);const d=s(()=>l("menu-label"),"button");await t(d()).toHaveAttribute("aria-haspopup","dialog"),await e.click(d());const i=await r.findByRole("dialog",{name:"Skattemelding 2024"});await t(i.tagName).toBe("DIALOG"),await t(i.matches(":modal")).toBe(!0),await t(i).toHaveAttribute("data-placement","bottom"),await t(d()).toHaveAttribute("aria-controls",i.id),await t(p(i).getByRole("heading",{name:"Skattemelding 2024"})).toBeVisible();const h=p(i).getByRole("menu");await a(()=>t(h.contains(c())).toBe(!0)),await a(()=>t(c()).toHaveTextContent("Del og gi tilgang")),await t(c()).toHaveAttribute("role","menuitem"),await e.keyboard("{ArrowDown}"),await a(()=>t(c()).toHaveTextContent("Marker som ny")),await e.click(p(i).getByRole("button",{name:/Lukk|Close/})),await a(()=>t(d()).toHaveAttribute("aria-expanded","false")),await t(i.matches(":modal")).toBe(!1),await a(()=>t(d()).toHaveFocus());const B=s(()=>l("menu-heading"),"overridden");await e.click(B());const f=await r.findByRole("dialog",{name:"Valg for meldingen"});await e.click(p(f).getByText("Flytt til arkiv")),await a(()=>t(B()).toHaveAttribute("aria-expanded","false")),await t(f.matches(":modal")).toBe(!1);const x=s(()=>l("menu-fallback"),"fallback");await e.click(x());const H=await r.findByRole("dialog",{name:/^(Meny|Menu)$/}),E={clientX:10,clientY:10};await e.pointer([{keys:"[MouseLeft>]",target:H,coords:E},{keys:"[/MouseLeft]",target:H,coords:E}]),await a(()=>t(x()).toHaveAttribute("aria-expanded","false")),await a(()=>t(x()).toHaveFocus())},"play")},b={render:s(n=>o.jsxs(k,{children:[o.jsx(w,{title:"As badge",icon:D,linkIcon:!0,badge:o.jsx(u,{...n,placement:"right",id:"menu-1"})}),o.jsx(w,{title:"As controls",icon:D,controls:o.jsx(u,{...n,placement:"right",id:"menu-2"})})]}),"render")},y={render:s(n=>{const m=I.items[0],r=I.items[1];return o.jsxs(k,{children:[o.jsx(T,{...m,controls:o.jsx(u,{...n,placement:"right",id:"menu-1"})}),o.jsx(T,{...r,controls:o.jsx(u,{...n,placement:"right",id:"menu-2"})})]})},"render")},ne=["Default","BottomSheetOnMobile","ListControls","DialogControls"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
    const activeItem = () => doc.activeElement as HTMLElement;
    await expect(window.innerWidth).toBeLessThan(1024);

    // The heading is the label, arrow keys move between items, and the close button closes the sheet.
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
    const menu = within(dialog).getByRole('menu');
    await waitFor(() => expect(menu.contains(activeItem())).toBe(true));
    await waitFor(() => expect(activeItem()).toHaveTextContent('Del og gi tilgang'));
    await expect(activeItem()).toHaveAttribute('role', 'menuitem');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Marker som ny'));
    await userEvent.click(within(dialog).getByRole('button', {
      name: /Lukk|Close/
    }));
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
}`,...g.parameters?.docs?.source},description:{story:"Below desktop width the menu opens as a bottom sheet (Designsystemet's Dialog) with a heading and a close button.",...g.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...y.parameters?.docs?.source}}};export{g as BottomSheetOnMobile,v as Default,y as DialogControls,b as ListControls,ne as __namedExportsOrder,oe as default};
