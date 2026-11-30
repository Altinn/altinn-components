var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a6 as t,c as p}from"./iframe-CHrIw2La.js";import{S as l}from"./Handshake-DAg0d-X2.js";import{S as a}from"./Bell-s4qqosuq.js";import{S as m}from"./Hashtag-D7CDpX36.js";import{S as c}from"./Files-D5JZef1D.js";import{A as g}from"./AccountListItem-Csjyjw7U.js";import{A as d}from"./AccountListItemDetails-Bj88jYSA.js";import{L as u}from"./List-hL2xEqzk.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-CoCOt6Md.js";import"./Input-DxWRXSmX.js";import"./Avatar-OItirj4r.js";import"./AvatarGroup-C07UlIx1.js";import"./Badge-DszhADlS.js";import"./Tooltip-Csrn_JYi.js";import"./Heading-CQfghn16.js";import"./useHighlightedText-DRlhhBgP.js";import"./ChevronUp-D5u10vAr.js";import"./ChevronDown-LTyKGgxn.js";import"./ChevronRight-CR30_9Wu.js";import"./HeartFill-ym9X3Yho.js";import"./ContextMenu-xp7ByWmS.js";import"./useDropdownMenuController-C3VNAAow.js";import"./Dropdown-BoDvFAz7.js";import"./SearchField-DsfxNW9V.js";import"./MagnifyingGlass-nwRtFTFk.js";import"./MenuListItem-CoZ_26cf.js";import"./MenuListDivider-BN4NekVA.js";import"./MenuItem-CsrYzC_q.js";import"./CheckboxUncheckedIcon-DIURA0FV.js";import"./RadioUncheckedIcon-D4s0xYa3.js";import"./ItemMedia-ChVL488S.js";import"./ItemLabel-wm5NzTU4.js";import"./ItemControls-BDRo-FHD.js";import"./FieldBase-P7yogLuD.js";import"./Typography-BaLs3PTx.js";import"./Field-D57s-_KJ.js";import"./Label-DKkWOr-F.js";import"./useMenu-C8dV6tP7.js";import"./InformationSquare-KW4NQtQO.js";import"./Section-SCYS785P.js";import"./Flex-D3C0HXvY.js";import"./ButtonGroup-CjG7aV2R.js";import"./Divider-D84HXsoZ.js";import"./SettingsItem-4JS-_hJK.js";import"./SettingsItemBase-BbB1Oj06.js";import"./ItemBase-8JGDRUoN.js";import"./ItemLink-CGwrcvFy.js";import"./SettingsModal-CerljkBV.js";import"./ModalBody-CqORVamM.js";import"./ButtonIcon-DXsumOzA.js";import"./ButtonLabel-DuLkcmJd.js";import"./AccountOrganization-ChgZjvJ8.js";import"./Byline-DOupVQPX.js";const xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},bt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: true
  } as AccountListItemProps
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: true,
    expanded: true,
    interactive: false,
    children: <AccountListItemDetails settings={[{
      id: '1',
      title: 'Rolle og tilganger',
      value: 'Daglig leder',
      badge: {
        label: '4 tilganger'
      },
      icon: HandshakeIcon,
      linkIcon: true
    }, {
      id: '2',
      title: 'Varslinger på SMS',
      icon: BellIcon,
      badge: {
        variant: 'text',
        label: 'Legg til'
      },
      variant: 'modal',
      linkIcon: true
    }, {
      id: '2',
      title: 'Varslinger på e-post',
      value: 'mathias@gmail.com',
      icon: BellIcon,
      badge: {
        variant: 'text',
        label: 'Endre'
      },
      variant: 'modal',
      linkIcon: true
    }, {
      id: '3',
      title: 'Organisasjonsnummer',
      value: 'XXX XXX XXX',
      icon: HashtagIcon,
      as: 'button',
      onClick: () => alert('Org nr. ble kopiert'),
      controls: <Button as="div" size="xs" variant="ghost">
                <FilesIcon />
                <span>Kopier org. nr</span>
              </Button>
    }]} organization={[{
      title: 'Diaspora Bergensis',
      description: 'Org nr. 928914038',
      avatar: {
        type: 'company',
        name: 'Diaspora Bergensis'
      },
      selected: true,
      items: [{
        title: 'Diaspora Bergensis',
        description: 'Org nr. 928914038',
        avatar: {
          type: 'company',
          name: 'Diaspora Bergensis',
          variant: 'outline'
        }
      }]
    }]} />
  } as AccountListItemProps
}`,...n.parameters?.docs?.source}}};export{r as Default,n as Expanded,bt as __namedExportsOrder,xt as default};
