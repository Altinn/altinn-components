var v=Object.defineProperty;var r=(t,i)=>v(t,"name",{value:i,configurable:!0});import{a6 as e}from"./iframe-BxWaoqj6.js";import{S as I}from"./ArrowRedo-D3gZyawr.js";import{S as k}from"./EyeClosed-C-Gl0FMU.js";import{S as w}from"./Archive-D5OVS1z4.js";import{S as B}from"./Trash-dpefkm4S.js";import{S as D}from"./ClockDashed-CdkdkkbS.js";import{C as a}from"./ContextMenu-BFzbyrmk.js";import{i as u}from"./inboxSearchResults-B1TGkqBD.js";import{S as d}from"./TeddyBear-B5_1aqHg.js";import{L as h}from"./List-CN0DHh04.js";import{D as g}from"./DialogListItem-BPfnd5Mn.js";import{L as y}from"./ListItem-CBfk8yHx.js";import"./preload-helper-Cc2_yIPf.js";import"./useDropdownMenuController-Dxu8yeRc.js";import"./Dropdown-Ctr0zN8b.js";import"./SearchField-BTZ93L-V.js";import"./MagnifyingGlass-CL1CHdMD.js";import"./MenuListItem-nEGtZGGR.js";import"./MenuListDivider-Dag_T1yY.js";import"./MenuItem-Dt3PLlxK.js";import"./CheckboxUncheckedIcon-DAuabLrG.js";import"./RadioUncheckedIcon-ByRX_2LB.js";import"./ItemMedia-D9ET2jDL.js";import"./Avatar-DLuAbd1f.js";import"./AvatarGroup-q3934wy9.js";import"./ItemLabel-CuOZLQYJ.js";import"./Heading-CVggwL1y.js";import"./useHighlightedText-Ce00kPv4.js";import"./ItemControls-Bq3MTIam.js";import"./Badge-D1--qa_C.js";import"./Tooltip-CK9GZcSm.js";import"./ChevronRight-DCNaUSF-.js";import"./FieldBase-Dqb8O7n0.js";import"./Typography-BzRcBAI3.js";import"./Field-DmH9AhID.js";import"./Label-8X40YOKl.js";import"./Input-D9lwScMC.js";import"./useMenu-Dkf53BM9.js";import"./InformationSquare-vWE2_kYB.js";import"./dialogs-Dniu8eiB.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-CVwCJjXq.js";import"./AttachmentList-BNijTWCy.js";import"./File-lKgQ5kzL.js";import"./HiddenItems-IRyRxfrU.js";import"./Section-D0OTs8ua.js";import"./Flex-Bp8rOj83.js";import"./TransmissionList-56_7rL07.js";import"./Transmission-BdYk8SJl.js";import"./SeenByLog-BSJR_Pg6.js";import"./SeenByLogItem-Bw_w_vkX.js";import"./Byline-Cgqp2S4G.js";import"./SeenByLogButton-B_1_wLsB.js";import"./Divider-BCP22MOH.js";import"./DialogActions-DjTkikhH.js";import"./ButtonGroup-CiA0jhgm.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ItemBase-CBfYc54m.js";import"./ItemLink-BQaOdl6x.js";import"./DialogByline-D5sxR1G0.js";import"./DialogMetadata-COdhy15F.js";import"./DialogStatus-QgJVuo0p.js";import"./Paperclip-CuInnf1y.js";import"./Files-CuhqWqwG.js";import"./Checkmark-BesvHcxN.js";import"./MetaBase-BtmIBi0i.js";import"./MetaItem-DQfCmxf_.js";import"./ProgressIcon-RuJhYmGq.js";import"./ChevronUp-qghFeEn-.js";import"./ChevronDown-CW1ecCvx.js";const{expect:s,userEvent:n,within:x}=__STORYBOOK_MODULE_TEST__,zt={title:"Menu/ContextMenu",component:a,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:I,title:"Del og gi tilgang",onClick:r(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:k,title:"Marker som ny"},{id:"3",groupId:"2",icon:w,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:B,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:D,title:"Aktivitetslogg"}]}},m={args:{id:"context-menu-default"},play:r(async({canvasElement:t})=>{const i=x(t),o=x(document.body),l=i.getByRole("button");await n.click(l),await s(o.getAllByRole("menu")[0]).toBeInTheDocument(),await n.keyboard("{Escape}"),await s(o.queryByRole("menu")).not.toBeInTheDocument(),await n.click(l),await n.click(t),await s(o.queryByRole("menu")).not.toBeInTheDocument(),await n.click(l);const b=o.getByText("Flytt til arkiv");await n.click(b),await s(o.queryByRole("menu")).not.toBeInTheDocument()},"play")},c={render:r(t=>e.jsxs(h,{children:[e.jsx(y,{title:"As badge",icon:d,linkIcon:!0,badge:e.jsx(a,{...t,placement:"right",id:"menu-1"})}),e.jsx(y,{title:"As controls",icon:d,controls:e.jsx(a,{...t,placement:"right",id:"menu-2"})})]}),"render")},p={render:r(t=>{const i=u.items[0],o=u.items[1];return e.jsxs(h,{children:[e.jsx(g,{...i,controls:e.jsx(a,{...t,placement:"right",id:"menu-1"})}),e.jsx(g,{...o,controls:e.jsx(a,{...t,placement:"right",id:"menu-2"})})]})},"render")},Gt=["Default","ListControls","DialogControls"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
    const button = canvas.getByRole('button');
    await userEvent.click(button);

    // ensure that the context menu is visible
    await expect(body.getAllByRole('menu')[0]).toBeInTheDocument();

    // close the context menu by pressing escape key
    await userEvent.keyboard('{Escape}');
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();

    // open the context menu again and close by clicking outside
    await userEvent.click(button);
    await userEvent.click(canvasElement);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();

    // open the context menu again and select an item
    await userEvent.click(button);
    const item = body.getByText('Flytt til arkiv');
    await userEvent.click(item);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...p.parameters?.docs?.source}}};export{m as Default,p as DialogControls,c as ListControls,Gt as __namedExportsOrder,zt as default};
