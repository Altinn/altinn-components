var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-Dco0di1j.js";import{S as l}from"./Handshake-C0xiTFf7.js";import{S as a}from"./Bell-BrlILFrh.js";import{S as m}from"./Hashtag-Dc-lPma8.js";import{S as c}from"./Files-trmy7SCJ.js";import{A as g}from"./AccountListItem-wqthKAG_.js";import{A as d}from"./AccountListItemDetails-BeljocyW.js";import{L as u}from"./List-Bn8ih4SP.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-QUHfJd-4.js";import"./Input-zsGNk5_W.js";import"./Avatar-BaAkznwy.js";import"./AvatarGroup-BNEp9dZs.js";import"./Badge-hVJTyXCt.js";import"./Tooltip-CLBX-XdA.js";import"./Heading-B4iGsUnd.js";import"./useHighlightedText-Dqx4j-wQ.js";import"./ChevronUp-DciDSstV.js";import"./ChevronDown-Bqxr3HzE.js";import"./ChevronRight-ZMrYTcry.js";import"./HeartFill-Daw-wiev.js";import"./ContextMenu-Dz-cIUE4.js";import"./useDropdownMenuController-DDmAB5Xt.js";import"./useIsDesktop-DrXvhhH2.js";import"./Dropdown-BbAv445k.js";import"./SearchField-GFcZj_cK.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CAQ62fkx.js";import"./MenuListItem-Cx0h3iSu.js";import"./MenuListDivider-CJq5udc5.js";import"./MenuItem-C1LnkklH.js";import"./CheckboxUncheckedIcon-BFGR-mNA.js";import"./RadioUncheckedIcon-BR7qKZO8.js";import"./ItemMedia-Dwmmd4DH.js";import"./ItemLabel-CYYo2SKR.js";import"./ItemControls-BNlFsRCI.js";import"./FieldBase-D2mj6boJ.js";import"./Typography-DA2g1LY9.js";import"./Field-BOJQ2Tg0.js";import"./Label-BDdVlm45.js";import"./useMenu-DJbmm7ym.js";import"./InformationSquare-D06BZeVJ.js";import"./Section-CAtzw-eF.js";import"./Flex--o8rF4Wy.js";import"./ButtonGroup-B8XGl0tX.js";import"./Divider-ChYMF7U6.js";import"./SettingsItem-CASTnlst.js";import"./SettingsItemBase-CBo6Vcw4.js";import"./ItemBase-DwdSz-HL.js";import"./ItemLink-U_Jy8ho_.js";import"./SettingsModal-BIgPr5HK.js";import"./ModalBody-B5lpp93Y.js";import"./ButtonLabel-Cu-LgWsc.js";import"./AccountOrganization-CRsAdonB.js";import"./Byline-9c8dIH92.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};export{r as Default,n as Expanded,Xt as __namedExportsOrder,bt as default};
