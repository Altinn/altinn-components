var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-CXSTY4GO.js";import{S as m}from"./Handshake-y64z476N.js";import{S as a}from"./Bell-BncMgsOR.js";import{S as l}from"./Hashtag-BObcVMEq.js";import{S as c}from"./Files-C5ZPqimr.js";import{A as g}from"./AccountListItem-CRqyptky.js";import{A as d}from"./AccountListItemDetails-nXp0W3_6.js";import{L as u}from"./List-Df7xrbxq.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-BU5wfQiz.js";import"./Input-D70xpeYy.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./Badge-BUHgBHff.js";import"./Tooltip-jIhXyOsp.js";import"./Heading-J3v0ddBB.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./ChevronUp-DzEnaFut.js";import"./ChevronDown-D_S8fS_S.js";import"./ChevronRight-DNV60ifM.js";import"./HeartFill-DaKoBgft.js";import"./Heart-F2uQBcc_.js";import"./ContextMenu-DvhN4mBz.js";import"./useIsDesktop-BwH1CXJ2.js";import"./useDropdownMenuController-BUYTvkVM.js";import"./SearchField-Bo-Fkifi.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-FpbBNwO-.js";import"./MenuListItem-EMPSJ93W.js";import"./MenuListDivider-BTI4_pAi.js";import"./MenuItem-C-i-Xj0n.js";import"./CheckboxUncheckedIcon-J2Ngmh_Z.js";import"./RadioUncheckedIcon-o_FUBgxZ.js";import"./ItemMedia-DZQpd6Zi.js";import"./ItemLabel-DBXSYi53.js";import"./ItemControls-C-u8W0D8.js";import"./FieldBase-CVemBh0X.js";import"./Typography-Domm4JoP.js";import"./Field-CSEXIIXk.js";import"./Label-Dm5t9MNB.js";import"./useMenu-BQEAYqG9.js";import"./InformationSquare-B0wuiw1o.js";import"./Dropdown-Df5PcAFj.js";import"./Section-UjCOGCi1.js";import"./Flex-SE6cyl0R.js";import"./ButtonGroup-D5c3OPgb.js";import"./Divider-BAKhjsoZ.js";import"./SettingsItem-D0inTHYj.js";import"./SettingsItemBase-Bccl9S2r.js";import"./ItemBase-CTxwLC9L.js";import"./ItemLink-V23lxbNF.js";import"./SettingsModal-Di0sJQ00.js";import"./ModalBody-Bzhgt0oD.js";import"./ButtonLabel-Oikrs9cn.js";import"./AccountOrganization-CXnsgwfa.js";import"./Byline-CscJKl1N.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
