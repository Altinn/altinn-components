var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-C2Q_LPYE.js";import{S as m}from"./Handshake-BH4YOiDD.js";import{S as a}from"./Bell-B7SlAYu9.js";import{S as l}from"./Hashtag-D5mcz5wh.js";import{S as c}from"./Files-CyPHZaec.js";import{A as g}from"./AccountListItem-B9v5Qio8.js";import{A as d}from"./AccountListItemDetails-CrvGs4cC.js";import{L as u}from"./List-D3AqlrQs.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-z8Ku6Fwc.js";import"./Input-DSYzzJrp.js";import"./Avatar-BYZtQsms.js";import"./AvatarGroup-B1Ncu5np.js";import"./Badge-Cf97-GMa.js";import"./Tooltip-CrV-juEC.js";import"./Heading-BDUMQEC5.js";import"./useHighlightedText-ByuTSiup.js";import"./ChevronUp-bzlUQkg2.js";import"./ChevronDown-rBlSH3ld.js";import"./ChevronRight-DYTi8OSu.js";import"./HeartFill-CkXVatl5.js";import"./Heart-CfCOXu3X.js";import"./ContextMenu-D5nxrQd0.js";import"./useDropdownMenuController-Dpe8Tluq.js";import"./useIsDesktop-DTBTz6bQ.js";import"./Dropdown-CDHmSCAm.js";import"./SearchField-BR1d-ZAt.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DKc3cXeZ.js";import"./MenuListItem-CfxghX8W.js";import"./MenuListDivider-HcAqsnL5.js";import"./MenuItem-BLxol1_t.js";import"./CheckboxUncheckedIcon-pdzJSB-x.js";import"./RadioUncheckedIcon-BPAV7j2w.js";import"./ItemMedia-CuHxQThG.js";import"./ItemLabel-Dgfu3sdN.js";import"./ItemControls-T0Bic9HU.js";import"./FieldBase-CsDqjFV-.js";import"./Typography-DsqxghWf.js";import"./Field-B4n1d1Le.js";import"./Label-mCY3HHH5.js";import"./useMenu-C_wwKOmU.js";import"./InformationSquare-Cg9-DvHn.js";import"./Section-DWpB2xV3.js";import"./Flex-Bza4r2_t.js";import"./ButtonGroup-pk9klUdd.js";import"./Divider-Byp5nrDZ.js";import"./SettingsItem-Cj6xbxOA.js";import"./SettingsItemBase-CE4yoRkP.js";import"./ItemBase-D5oWTTZf.js";import"./ItemLink-BskJ6wCr.js";import"./SettingsModal-vrscdXJ6.js";import"./ModalBody-CAbDsqrH.js";import"./ButtonLabel-COITfaso.js";import"./AccountOrganization-CVJDxTdX.js";import"./Byline-C282CqBb.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};export{r as Default,n as Expanded,It as __namedExportsOrder,Xt as default};
