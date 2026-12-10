var I=Object.defineProperty;var c=(i,l)=>I(i,"name",{value:l,configurable:!0});import{a7 as r}from"./iframe-CI2DOTSa.js";import{S as E}from"./ArrowRedo-UruJ8XP7.js";import{S as H}from"./EyeClosed-DyqCZ5vB.js";import{S as T}from"./Archive-DN2drLrw.js";import{S as D}from"./Trash-pjsrf1QL.js";import{S as f}from"./ClockDashed-CCNlbBax.js";import{C as u}from"./ContextMenu-CuKFko5_.js";import{i as v}from"./inboxSearchResults-DwTqwLaS.js";import{S as y}from"./TeddyBear-KbTUuRsI.js";import{L as k}from"./List-CJMt6K8A.js";import{D as x}from"./DialogListItem-Bu5HYBDu.js";import{L as b}from"./ListItem-CM0uageR.js";import"./preload-helper-Cc2_yIPf.js";import"./useDropdownMenuController-pag6B5uI.js";import"./useIsDesktop-B40ZOq6X.js";import"./Dropdown-C6x-ubRs.js";import"./SearchField-CZYdsxKt.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-mWsCKvsr.js";import"./MenuListItem-DgKzHAJH.js";import"./MenuListDivider-B3qO0ECa.js";import"./MenuItem-oMkkpdVp.js";import"./CheckboxUncheckedIcon-J0MA2C9M.js";import"./RadioUncheckedIcon-DIRzNXB8.js";import"./ItemMedia-B08rTNFu.js";import"./Avatar-B--3hL2w.js";import"./AvatarGroup-BKhrKcm9.js";import"./ItemLabel-arNhUSiZ.js";import"./Heading-DXdw1r5U.js";import"./useHighlightedText-CbfmAxv-.js";import"./ItemControls-BiSDPHZj.js";import"./Badge-BvcYdZHl.js";import"./Tooltip-Bz9zpbxy.js";import"./ChevronRight-CKWuyEpl.js";import"./FieldBase-BcO4aKFU.js";import"./Typography-BxEcaSQX.js";import"./Field-VaLL_i6f.js";import"./Label-BzVDMx1f.js";import"./Input-DwENvugx.js";import"./useMenu-xK80mrvP.js";import"./InformationSquare-CY9vkcRG.js";import"./dialogs-CFhWLPCw.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-0ATgszXw.js";import"./AttachmentList-D_C9ZHge.js";import"./File-DG64nA88.js";import"./HiddenItems-CS9hJG98.js";import"./Section-CpYS8ejN.js";import"./Flex-BfAY-K5l.js";import"./TransmissionList-DYWf0u44.js";import"./Transmission-CX35IPsP.js";import"./SeenByLog-BwyqogC2.js";import"./SeenByLogItem-DMefil1p.js";import"./Byline-ni5e_acl.js";import"./SeenByLogButton-BV72lzQi.js";import"./Divider-CnEhCSb2.js";import"./DialogActions-B-Av35IE.js";import"./ButtonGroup-DTpNS14N.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ItemBase-DvGwMwZX.js";import"./ItemLink-DqlJj36F.js";import"./DialogByline-OrJIbwgx.js";import"./DialogMetadata-DiEWMj5z.js";import"./DialogStatus-MZ_LnCeY.js";import"./Paperclip-BHPBhgUp.js";import"./Files-DJDoUzIP.js";import"./Checkmark-DFtoIveK.js";import"./MetaBase-BIS2laX4.js";import"./MetaItem-CyYHjWzQ.js";import"./ProgressIcon-BlkPV_c4.js";import"./ChevronUp-BofmL045.js";import"./ChevronDown-Dr9FGYtM.js";const{expect:t,userEvent:e,waitFor:o,within:B}=__STORYBOOK_MODULE_TEST__,Wt={title:"Menu/ContextMenu",component:u,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:E,title:"Del og gi tilgang",onClick:c(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:H,title:"Marker som ny"},{id:"3",groupId:"2",icon:T,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:D,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:f,title:"Aktivitetslogg"}]}},p={args:{id:"context-menu-default"},play:c(async({canvasElement:i})=>{const l=B(i),a=B(document.body),n=c(()=>l.getByRole("button"),"getButton");await e.click(n());const s=await a.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(s.closest('[role="dialog"]')).toBeNull();const g=s.closest("[popover]");await t(g.matches(":popover-open")).toBe(!0),await t(g.matches(":modal")).toBe(!1),await t(n()).toHaveAttribute("aria-haspopup","menu"),await t(n()).toHaveAttribute("aria-expanded","true"),await t(n()).toHaveAttribute("aria-controls",s.id),await t(s).toHaveAttribute("aria-labelledby",n().id);const m=c(()=>document.activeElement,"activeItem");await o(()=>t(s.contains(document.activeElement)).toBe(!0)),await t(s).not.toHaveAttribute("aria-activedescendant"),await o(()=>t(m()).toHaveTextContent("Del og gi tilgang")),await t(m()).toHaveAttribute("role","menuitem"),await e.keyboard("{ArrowDown}"),await o(()=>t(m()).toHaveTextContent("Marker som ny")),await e.keyboard("{End}"),await o(()=>t(m()).toHaveTextContent("Aktivitetslogg")),await e.keyboard("{Home}"),await o(()=>t(m()).toHaveTextContent("Del og gi tilgang")),await e.keyboard("f"),await o(()=>t(m()).toHaveTextContent("Flytt til arkiv")),await e.keyboard("f"),await o(()=>t(m()).toHaveTextContent("Flytt til papirkurv")),await e.tab(),await o(()=>t(a.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(n()).toHaveFocus()),await e.click(n()),await a.findByRole("menu"),await e.keyboard("{Escape}"),await o(()=>t(a.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(n()).toHaveFocus()),await e.click(n()),await o(()=>t(a.getByRole("menu").contains(document.activeElement)).toBe(!0)),await e.keyboard(" "),await o(()=>t(a.queryByRole("menu")).not.toBeInTheDocument()),await e.click(n()),await e.click(i),await t(a.queryByRole("menu")).not.toBeInTheDocument(),await e.click(n());const h=a.getByText("Flytt til arkiv");await e.click(h),await t(a.queryByRole("menu")).not.toBeInTheDocument()},"play")},d={render:c(i=>r.jsxs(k,{children:[r.jsx(b,{title:"As badge",icon:y,linkIcon:!0,badge:r.jsx(u,{...i,placement:"right",id:"menu-1"})}),r.jsx(b,{title:"As controls",icon:y,controls:r.jsx(u,{...i,placement:"right",id:"menu-2"})})]}),"render")},w={render:c(i=>{const l=v.items[0],a=v.items[1];return r.jsxs(k,{children:[r.jsx(x,{...l,controls:r.jsx(u,{...i,placement:"right",id:"menu-1"})}),r.jsx(x,{...a,controls:r.jsx(u,{...i,placement:"right",id:"menu-2"})})]})},"render")},Xt=["Default","ListControls","DialogControls"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...d.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...w.parameters?.docs?.source}}};export{p as Default,w as DialogControls,d as ListControls,Xt as __namedExportsOrder,Wt as default};
