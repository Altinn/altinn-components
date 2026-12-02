var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-B8utoYo0.js";import{S as l}from"./Handshake-BY17Q919.js";import{S as a}from"./Bell-DdeySvuH.js";import{S as m}from"./Hashtag-C736g1Au.js";import{S as c}from"./Files-j2h5qfbe.js";import{A as g}from"./AccountListItem-BWr4L726.js";import{A as d}from"./AccountListItemDetails-DiKO2gA8.js";import{L as u}from"./List-Lz65Ytea.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-9qd1skCg.js";import"./Input-B6uTckM8.js";import"./Avatar-DXqPgzWI.js";import"./AvatarGroup-aK2KD3X_.js";import"./Badge-BsyWH5lJ.js";import"./Tooltip-CJoiVD-_.js";import"./Heading-Divs6mXS.js";import"./useHighlightedText-fDxSU65G.js";import"./ChevronUp-C5pPCkgu.js";import"./ChevronDown-CRfMudYP.js";import"./ChevronRight-ByVeCvUn.js";import"./HeartFill-BsehH2yY.js";import"./ContextMenu-L4qfMka0.js";import"./useDropdownMenuController-DSqjL8qc.js";import"./useIsDesktop-CXslUk8X.js";import"./Dropdown-tmzFdUs8.js";import"./SearchField-BObnmkmm.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CgNhSjdO.js";import"./MenuListItem-BZLPucXN.js";import"./MenuListDivider-DJbTL-6H.js";import"./MenuItem-CxNLObb1.js";import"./CheckboxUncheckedIcon-D0GSZFo7.js";import"./RadioUncheckedIcon-x6IafrMt.js";import"./ItemMedia-C56hfUO8.js";import"./ItemLabel-DY5evclM.js";import"./ItemControls-B_PbDs4h.js";import"./FieldBase-mICxAFrZ.js";import"./Typography-BxPbgolM.js";import"./Field-DbtwryVI.js";import"./Label-HdxKTN0T.js";import"./useMenu-O9pm3ooH.js";import"./InformationSquare-Dr9TtyBw.js";import"./Section-CbEUrWVH.js";import"./Flex-BmmdMY4O.js";import"./ButtonGroup-XTTCsTik.js";import"./Divider-D64z6BlQ.js";import"./SettingsItem-DBS5c6ar.js";import"./SettingsItemBase-D8MToqSb.js";import"./ItemBase-CdLe_kpC.js";import"./ItemLink-Hm4NQlka.js";import"./SettingsModal-CJ78vtTV.js";import"./ModalBody-Bb3wYGlb.js";import"./ButtonLabel-DDyG1yeN.js";import"./AccountOrganization-B5oRC7a5.js";import"./Byline-J3WtxCmX.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
