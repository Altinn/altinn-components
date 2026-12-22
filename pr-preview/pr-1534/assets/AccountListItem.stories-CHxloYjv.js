var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-BxCoyIs_.js";import{S as m}from"./Handshake-D6na4W3L.js";import{S as a}from"./Bell-Zmq5I3M_.js";import{S as l}from"./Hashtag-C6XaGWP0.js";import{S as c}from"./Files-6oyRzX2X.js";import{A as g}from"./AccountListItem-DTGNzuZy.js";import{A as d}from"./AccountListItemDetails-CGH_nxmb.js";import{L as u}from"./List-DjgQmpDs.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-DH9lwa_P.js";import"./Input-DA5jXNk5.js";import"./Avatar-B9LY_EYt.js";import"./AvatarGroup-DGXCFp-b.js";import"./Badge-CO6Ai-nU.js";import"./Tooltip-CpzW5bfS.js";import"./Heading-DfmWh6wM.js";import"./useHighlightedText-Qh0BUsG-.js";import"./ChevronUp-CZOlLW5l.js";import"./ChevronDown-DQl_8smq.js";import"./ChevronRight-wZzul9rX.js";import"./HeartFill-B1YgOM0Y.js";import"./Heart-DM_h43ac.js";import"./ContextMenu-Cp9W1lxn.js";import"./useIsDesktop-BFkgQPbY.js";import"./useDropdownMenuController-CKoWE0OF.js";import"./SearchField-Ds2uNgy9.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-2-Zrn1Q1.js";import"./MenuListItem-CC3SIzxm.js";import"./MenuListDivider-DtyMISI_.js";import"./MenuItem-BbWwZaBH.js";import"./CheckboxUncheckedIcon-CjuPy8PH.js";import"./RadioUncheckedIcon-BqtOxfQS.js";import"./ItemMedia-CKSKVAgQ.js";import"./ItemLabel-BitCzs0t.js";import"./ItemControls-CaDfuafy.js";import"./FieldBase-C0bAuMr5.js";import"./Typography-Bj0Txfqu.js";import"./Field-Cwjek9b9.js";import"./Label-BqAjkkMF.js";import"./useMenu-CLc_5E8k.js";import"./InformationSquare-C8OVTauH.js";import"./Dropdown-CryxYq4e.js";import"./Section-DQdsCZWC.js";import"./Flex-B5PwQ_Hx.js";import"./ButtonGroup-CJoG3ITf.js";import"./Divider-Dxx7-PRW.js";import"./SettingsItem-CiyigGKB.js";import"./SettingsItemBase-BH8iKKKx.js";import"./ItemBase-UcD-FqNh.js";import"./ItemLink-DfLhK99d.js";import"./SettingsModal-B7mqXkJF.js";import"./ModalBody-C06MeJQQ.js";import"./ButtonLabel-BA7p91q-.js";import"./AccountOrganization-DFS3fHyz.js";import"./Byline-ChShR44s.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
