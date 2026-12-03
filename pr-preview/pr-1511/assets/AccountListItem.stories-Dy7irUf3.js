var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-CS2a31VR.js";import{S as l}from"./Handshake-DsMdgFHe.js";import{S as a}from"./Bell-DUbf8bF2.js";import{S as m}from"./Hashtag-CK6E7A06.js";import{S as c}from"./Files-GE3pfMYk.js";import{A as g}from"./AccountListItem-Durktr-v.js";import{A as d}from"./AccountListItemDetails-BpdzNUoY.js";import{L as u}from"./List-uaelsIWs.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-DKBMoHpe.js";import"./Input-Dn9WGicS.js";import"./Avatar-B7YTRPQT.js";import"./AvatarGroup-CtVgCRr4.js";import"./Badge-CB_RsKFM.js";import"./Tooltip-D78uT3uj.js";import"./Heading-1pDV3dSx.js";import"./useHighlightedText-r3TdoBh6.js";import"./ChevronUp-BN3PlSJL.js";import"./ChevronDown-O2uTkpgu.js";import"./ChevronRight-QIAe1ayV.js";import"./HeartFill-Dbmg4M08.js";import"./ContextMenu-oacGvjc-.js";import"./useDropdownMenuController-DDcLAPx4.js";import"./useIsDesktop-5jh3v3no.js";import"./Dropdown-B27qmHm4.js";import"./SearchField-D6ewJEq_.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DyM0zQcd.js";import"./MenuListItem-C--FMvvO.js";import"./MenuListDivider-C5vk67JO.js";import"./MenuItem-Da6o3Lh-.js";import"./CheckboxUncheckedIcon-Xn3Phoo5.js";import"./RadioUncheckedIcon-BOpcVtGN.js";import"./ItemMedia-CXgNI3RQ.js";import"./ItemLabel-DdXa5IgR.js";import"./ItemControls-BruSQbB7.js";import"./FieldBase-B2bx557g.js";import"./Typography-BLsyzTEk.js";import"./Field-VQIQBcxE.js";import"./Label-CPnyaMWI.js";import"./useMenu-CCVX8wQh.js";import"./InformationSquare-CxRWPv8J.js";import"./Section-BVrInjem.js";import"./Flex-ujql-u-R.js";import"./ButtonGroup-Dho5rxXI.js";import"./Divider-DU7htK3R.js";import"./SettingsItem-BZhrYjuh.js";import"./SettingsItemBase-CyW9DcNy.js";import"./ItemBase-Jq3hmsuI.js";import"./ItemLink-1SnQPWKs.js";import"./SettingsModal-BulgJXkE.js";import"./ModalBody-CBhu1EUU.js";import"./ButtonLabel-C6qMJgSE.js";import"./AccountOrganization-BPs4QWUW.js";import"./Byline-BaN6Xc4e.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
