var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-BTWir5IU.js";import{S as m}from"./Handshake-C7EzsRTN.js";import{S as a}from"./Bell-DCU8vCTk.js";import{S as l}from"./Hashtag-8Jfuuk-P.js";import{S as c}from"./Files-DcZD8fhS.js";import{A as g}from"./AccountListItem-CYt9EZ16.js";import{A as d}from"./AccountListItemDetails-Dggzuw56.js";import{L as u}from"./List-BvDoA6nC.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-CFyw2Nip.js";import"./Input-BrzBtY8k.js";import"./Avatar-DPg1SabW.js";import"./AvatarGroup-DwNjxdz3.js";import"./Badge-z0xijDXB.js";import"./Tooltip-iMNIGniE.js";import"./Heading-BYAitL4A.js";import"./useHighlightedText-Di8H32Nj.js";import"./ChevronUp-DHcNaLQA.js";import"./ChevronDown-DnhCE_5V.js";import"./ChevronRight-BTJafNW-.js";import"./HeartFill-BXHoBiBz.js";import"./Heart-AXvBFDAN.js";import"./ContextMenu-Cnq2-tjM.js";import"./useDropdownMenuController-bxLcQX5h.js";import"./useIsDesktop-BZbe81hB.js";import"./Dropdown-C51b3wBN.js";import"./SearchField-C11ztSZT.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CQYHff5R.js";import"./MenuListItem-05w-OoJX.js";import"./MenuListDivider-DCf5Fx7c.js";import"./MenuItem-BDG3wSDi.js";import"./CheckboxUncheckedIcon-B52L1R46.js";import"./RadioUncheckedIcon-BtuCqLJr.js";import"./ItemMedia-tzO42QIl.js";import"./ItemLabel-CVFqvSsq.js";import"./ItemControls-3BsU5SL9.js";import"./FieldBase-tYeUXriI.js";import"./Typography-D5YFZi7K.js";import"./Field-BMnR9MT2.js";import"./Label-D_unGAQg.js";import"./useMenu-bhKsPFib.js";import"./InformationSquare-D48Mi6zu.js";import"./Section-JigtI2pL.js";import"./Flex-BGE8J0yZ.js";import"./ButtonGroup-BL1QDkQZ.js";import"./Divider-ChKmVCy5.js";import"./SettingsItem-U5gLlJal.js";import"./SettingsItemBase-D6bVzbTo.js";import"./ItemBase-C3JLc271.js";import"./ItemLink-C4ibmq7E.js";import"./SettingsModal-DFcP1_P5.js";import"./ModalBody-D8bV1IlC.js";import"./ButtonLabel-IiCsrmmN.js";import"./AccountOrganization-Uy09n8UU.js";import"./Byline-DGUEAqzh.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
