var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-vf5ixicp.js";import{S as m}from"./Handshake-Bvxmm8LS.js";import{S as a}from"./Bell-ChCRL-WJ.js";import{S as l}from"./Hashtag-CcRmqNHI.js";import{S as c}from"./Files-vjZ08rzG.js";import{A as g}from"./AccountListItem-CywH05DW.js";import{A as d}from"./AccountListItemDetails-Cw_gdDh1.js";import{L as u}from"./List-PVUEe1Eu.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-C1b6VaIl.js";import"./Input-AoWP1lt3.js";import"./Avatar-UlxDFEq5.js";import"./AvatarGroup-lXNRonnv.js";import"./Badge-CGwnorrt.js";import"./Tooltip-wLb_8Axd.js";import"./Heading-BHNG5YII.js";import"./useHighlightedText-C53LbO-a.js";import"./ChevronUp-BJE1KEC0.js";import"./ChevronDown-B5QkuCoD.js";import"./ChevronRight-CkHSJA7N.js";import"./HeartFill-C9iBWGns.js";import"./Heart-De4T8hM_.js";import"./ContextMenu-By5OZLvY.js";import"./useIsDesktop-DpJ1U1FR.js";import"./useDropdownMenuController-q8D_sibU.js";import"./SearchField-Bd0XDH26.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-BVuRUbna.js";import"./MenuListItem-CAEf1Ujo.js";import"./MenuListDivider-Dq2LUqXu.js";import"./MenuItem-Bq_zImYP.js";import"./CheckboxUncheckedIcon-DBhuC2gp.js";import"./RadioUncheckedIcon-DbGRisVu.js";import"./ItemMedia-D4LlQINp.js";import"./ItemLabel-ejbGYqwV.js";import"./ItemControls-PrPzK3Yu.js";import"./FieldBase-DZXfv0yn.js";import"./Typography-BISKs74B.js";import"./Field-CWeGMxG4.js";import"./Label-B1ieeC55.js";import"./useMenu-DOZ9EHkl.js";import"./InformationSquare-BJ5Bdc_P.js";import"./Dropdown-DKGCOdxm.js";import"./Section-CR1yofhd.js";import"./Flex-0ngLpnct.js";import"./ButtonGroup-DgKdrCLj.js";import"./Divider-dVwH1D-L.js";import"./SettingsItem-BFG-mu2X.js";import"./SettingsItemBase-CQCCnG2g.js";import"./ItemBase-Dxpwrz6Q.js";import"./ItemLink-BecocPkl.js";import"./SettingsModal-C7fACyHY.js";import"./ModalBody-Ho9bcvkF.js";import"./ButtonLabel-BdoTVvvP.js";import"./AccountOrganization-DQ-lWXrb.js";import"./Byline-C14n1YSh.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
