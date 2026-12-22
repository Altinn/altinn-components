var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-CPORVPK8.js";import{S as m}from"./Handshake-EsYalT7P.js";import{S as a}from"./Bell-DRV3Dvb9.js";import{S as l}from"./Hashtag-O4mL8_Te.js";import{S as c}from"./Files-CoQwKErT.js";import{A as g}from"./AccountListItem-DMeFPi_v.js";import{A as d}from"./AccountListItemDetails-BywCnGYW.js";import{L as u}from"./List-CqJfrz-o.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-BiHgvECw.js";import"./Input-TVY7jdwj.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./Heading-BaVk7fgW.js";import"./useHighlightedText-DZMnP7Ga.js";import"./ChevronUp-BZhjovCI.js";import"./ChevronDown-Dmo-TVIB.js";import"./ChevronRight-B3aTFaX6.js";import"./HeartFill-BoY9R5fA.js";import"./Heart-5BA35BHV.js";import"./ContextMenu-C6CvI1wF.js";import"./useIsDesktop-CMDeFUCI.js";import"./useDropdownMenuController-C8jVEN-m.js";import"./SearchField-BJ1FRK4R.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DYrOsvRO.js";import"./MenuListItem-CCxAdjBk.js";import"./MenuListDivider-HYp2ZsUB.js";import"./MenuItem-xZUqruUB.js";import"./CheckboxUncheckedIcon-CAfYvaqf.js";import"./RadioUncheckedIcon-VQ154gOV.js";import"./ItemMedia-QEOLLv-5.js";import"./ItemLabel-Bt-oP6Lw.js";import"./ItemControls-B_hKk4pk.js";import"./FieldBase-BTuCbr1j.js";import"./Typography-Br8UBFzc.js";import"./Field-BNuI9Ygy.js";import"./Label-CbefJ57X.js";import"./useMenu-ClkFUWOv.js";import"./InformationSquare-wr03nNe7.js";import"./Dropdown-DjL3XHdx.js";import"./Section-BAGs8RBS.js";import"./Flex-DNtsvorA.js";import"./ButtonGroup-B6VmL4b1.js";import"./Divider-DlhPimGm.js";import"./SettingsItem-kM86G5z0.js";import"./SettingsItemBase-CxqAyZRN.js";import"./ItemBase-CpvaZRfu.js";import"./ItemLink-COH6PAN3.js";import"./SettingsModal-oUlYjnUl.js";import"./ModalBody-Bgvm6HvE.js";import"./ButtonLabel-DS0ysHOZ.js";import"./AccountOrganization-CC0inuhY.js";import"./Byline-Ci9_gwOc.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
