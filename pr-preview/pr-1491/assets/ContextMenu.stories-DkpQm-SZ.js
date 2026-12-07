var I=Object.defineProperty;var c=(i,l)=>I(i,"name",{value:l,configurable:!0});import{a7 as r}from"./iframe-DZguErzD.js";import{S as E}from"./ArrowRedo-7DA1IiBk.js";import{S as H}from"./EyeClosed-BZnPym-9.js";import{S as T}from"./Archive-CaC8jsQ6.js";import{S as D}from"./Trash-B1QQEmkd.js";import{S as f}from"./ClockDashed-B6eJmwqF.js";import{C as u}from"./ContextMenu-Dopi4-Z4.js";import{i as v}from"./inboxSearchResults-bY-VSggm.js";import{S as y}from"./TeddyBear-B1cyqRFA.js";import{L as k}from"./List-DUCRfxLe.js";import{D as x}from"./DialogListItem-owyVAe7C.js";import{L as b}from"./ListItem-0PpV9A-2.js";import"./preload-helper-Cc2_yIPf.js";import"./useDropdownMenuController-5ZTfilfA.js";import"./useIsDesktop-B0z95R1z.js";import"./Dropdown-CB1VPJOx.js";import"./SearchField-CxlhZqqG.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DOsZ6vwN.js";import"./MenuListItem-Dy8yEOL1.js";import"./MenuListDivider-DcNMbKhB.js";import"./MenuItem-DCVIeuA8.js";import"./CheckboxUncheckedIcon-TvKRWumn.js";import"./RadioUncheckedIcon-CdicKaWz.js";import"./ItemMedia-DVKRXqIX.js";import"./Avatar-CTkGL9bv.js";import"./AvatarGroup-mTr_Maj-.js";import"./ItemLabel-CpQFjx9b.js";import"./Heading-CqOk9Q0G.js";import"./useHighlightedText-4Wp3wzqw.js";import"./ItemControls-q_b_QMc2.js";import"./Badge-BX4fATgj.js";import"./Tooltip-Cn2i6NPo.js";import"./ChevronRight-33lnCqNV.js";import"./FieldBase-z1hWWkBS.js";import"./Typography-BlvnJhEr.js";import"./Field-DBn0narb.js";import"./Label-OeGlvs-L.js";import"./Input-DhDIWdtc.js";import"./useMenu-CcCwYheo.js";import"./InformationSquare-IxslmsM5.js";import"./dialogs-snXnSi8s.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-0zRbh6dm.js";import"./AttachmentList-dce3ePdc.js";import"./File-DuRs58ut.js";import"./HiddenItems-D4ArQuvu.js";import"./Section-CMGm8ohA.js";import"./Flex-CIxbI3JB.js";import"./TransmissionList-Cc4t5ac_.js";import"./Transmission-DC36RIaz.js";import"./SeenByLog-Dtbjwq14.js";import"./SeenByLogItem-GsnyMbQT.js";import"./Byline-C8UhfCNm.js";import"./SeenByLogButton-DrO8Kk3w.js";import"./Divider-B8NQSRF4.js";import"./DialogActions-oxVStmKj.js";import"./ButtonGroup-BPdanUe3.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ItemBase-DoZjdBsl.js";import"./ItemLink-7VXzay2B.js";import"./DialogByline-B2DI-jEX.js";import"./DialogMetadata-CLq61ITD.js";import"./DialogStatus-sDuP1dv3.js";import"./Paperclip-D2toz13h.js";import"./Files-C6jQ2H0B.js";import"./Checkmark-BzntYmD6.js";import"./MetaBase-DHJ2W8iL.js";import"./MetaItem-BmKrqIZ6.js";import"./ProgressIcon-BxFHAQO3.js";import"./ChevronUp-DM4Y-uuK.js";import"./ChevronDown-CD729TmQ.js";const{expect:t,userEvent:e,waitFor:o,within:B}=__STORYBOOK_MODULE_TEST__,Wt={title:"Menu/ContextMenu",component:u,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:E,title:"Del og gi tilgang",onClick:c(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:H,title:"Marker som ny"},{id:"3",groupId:"2",icon:T,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:D,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:f,title:"Aktivitetslogg"}]}},p={args:{id:"context-menu-default"},play:c(async({canvasElement:i})=>{const l=B(i),a=B(document.body),n=c(()=>l.getByRole("button"),"getButton");await e.click(n());const s=await a.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(s.closest('[role="dialog"]')).toBeNull();const g=s.closest("[popover]");await t(g.matches(":popover-open")).toBe(!0),await t(g.matches(":modal")).toBe(!1),await t(n()).toHaveAttribute("aria-haspopup","menu"),await t(n()).toHaveAttribute("aria-expanded","true"),await t(n()).toHaveAttribute("aria-controls",s.id),await t(s).toHaveAttribute("aria-labelledby",n().id);const m=c(()=>document.activeElement,"activeItem");await o(()=>t(s.contains(document.activeElement)).toBe(!0)),await t(s).not.toHaveAttribute("aria-activedescendant"),await o(()=>t(m()).toHaveTextContent("Del og gi tilgang")),await t(m()).toHaveAttribute("role","menuitem"),await e.keyboard("{ArrowDown}"),await o(()=>t(m()).toHaveTextContent("Marker som ny")),await e.keyboard("{End}"),await o(()=>t(m()).toHaveTextContent("Aktivitetslogg")),await e.keyboard("{Home}"),await o(()=>t(m()).toHaveTextContent("Del og gi tilgang")),await e.keyboard("f"),await o(()=>t(m()).toHaveTextContent("Flytt til arkiv")),await e.keyboard("f"),await o(()=>t(m()).toHaveTextContent("Flytt til papirkurv")),await e.tab(),await o(()=>t(a.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(n()).toHaveFocus()),await e.click(n()),await a.findByRole("menu"),await e.keyboard("{Escape}"),await o(()=>t(a.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(n()).toHaveFocus()),await e.click(n()),await o(()=>t(a.getByRole("menu").contains(document.activeElement)).toBe(!0)),await e.keyboard(" "),await o(()=>t(a.queryByRole("menu")).not.toBeInTheDocument()),await e.click(n()),await e.click(i),await t(a.queryByRole("menu")).not.toBeInTheDocument(),await e.click(n());const h=a.getByText("Flytt til arkiv");await e.click(h),await t(a.queryByRole("menu")).not.toBeInTheDocument()},"play")},d={render:c(i=>r.jsxs(k,{children:[r.jsx(b,{title:"As badge",icon:y,linkIcon:!0,badge:r.jsx(u,{...i,placement:"right",id:"menu-1"})}),r.jsx(b,{title:"As controls",icon:y,controls:r.jsx(u,{...i,placement:"right",id:"menu-2"})})]}),"render")},w={render:c(i=>{const l=v.items[0],a=v.items[1];return r.jsxs(k,{children:[r.jsx(x,{...l,controls:r.jsx(u,{...i,placement:"right",id:"menu-1"})}),r.jsx(x,{...a,controls:r.jsx(u,{...i,placement:"right",id:"menu-2"})})]})},"render")},Xt=["Default","ListControls","DialogControls"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
