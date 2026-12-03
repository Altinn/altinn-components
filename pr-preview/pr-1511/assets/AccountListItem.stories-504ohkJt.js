var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-BhAxpwwN.js";import{S as l}from"./Handshake-D_H6jsL0.js";import{S as a}from"./Bell-D-UVJHpE.js";import{S as m}from"./Hashtag-XvPN-shL.js";import{S as c}from"./Files-z4ZYhM7E.js";import{A as g}from"./AccountListItem-CaJ7tg4R.js";import{A as d}from"./AccountListItemDetails-BZc161gA.js";import{L as u}from"./List-CX5_NyLG.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-CWMT1otA.js";import"./Input-DTP9R3Ef.js";import"./Avatar-D1tediEs.js";import"./AvatarGroup-zgDfX9Aa.js";import"./Badge-fCjihXpC.js";import"./Tooltip-DrQTouNH.js";import"./Heading-DBYMcYob.js";import"./useHighlightedText-xGC5TId5.js";import"./ChevronUp-DFsfhgtd.js";import"./ChevronDown-B6bH2viv.js";import"./ChevronRight-BvjCdpjH.js";import"./HeartFill-CmTLVZga.js";import"./ContextMenu-DzO1NjkI.js";import"./useDropdownMenuController-Dl-FnX5z.js";import"./useIsDesktop-D1tvvB2c.js";import"./Dropdown-lhnDSgFn.js";import"./SearchField-DJvIzKXl.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-Cm583tfe.js";import"./MenuListItem-DtlGHvbM.js";import"./MenuListDivider-1oY0_8YY.js";import"./MenuItem-BS4adxBC.js";import"./CheckboxUncheckedIcon-Bg1jMx-3.js";import"./RadioUncheckedIcon-D1LxSpMT.js";import"./ItemMedia-CKxaYzQI.js";import"./ItemLabel-BsdUlbvs.js";import"./ItemControls-BgBj9WEp.js";import"./FieldBase-Ce54exsC.js";import"./Typography-Dxw402H9.js";import"./Field-NTx34InA.js";import"./Label-EZYoT7Nx.js";import"./useMenu-RlBuyGAx.js";import"./InformationSquare-BSi_Tl5E.js";import"./Section-Dm7XHRzb.js";import"./Flex-ygVVEuiF.js";import"./ButtonGroup-CqBFTh8e.js";import"./Divider-DFoHheVK.js";import"./SettingsItem-Rb8vY5s9.js";import"./SettingsItemBase-CgwErddq.js";import"./ItemBase-Dsrk9gmI.js";import"./ItemLink-DR22Skwg.js";import"./SettingsModal-CgwlIpO8.js";import"./ModalBody-CE3ntHGy.js";import"./ButtonLabel-Cn5g93v5.js";import"./AccountOrganization-BvZh6__-.js";import"./Byline-D7wcAC5r.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
