var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-CcLz7zh4.js";import{S as m}from"./Handshake-Bl65G2we.js";import{S as a}from"./Bell-CepmnPNJ.js";import{S as l}from"./Hashtag-BTEnsDKW.js";import{S as c}from"./Files-BuigbGuR.js";import{A as g}from"./AccountListItem-B4OmXI9q.js";import{A as d}from"./AccountListItemDetails-DfMUD85Y.js";import{L as u}from"./List-DSgGGZJX.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-D5kDI_k-.js";import"./Input-Bwdn0dDJ.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./Heading-W20scA0X.js";import"./useHighlightedText-BkpfoeSv.js";import"./ChevronUp-BEMfF444.js";import"./ChevronDown-DZBxhdh_.js";import"./ChevronRight-DpwNIDq0.js";import"./HeartFill-CbteVT6p.js";import"./Heart-ChIoYvab.js";import"./ContextMenu-Ca8ZKEkx.js";import"./useDropdownMenuController-Ct9H3C70.js";import"./useIsDesktop-BB1HbD6K.js";import"./Dropdown-CP7Z2Akm.js";import"./SearchField-Rhah3bzo.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-AN-l9U7P.js";import"./MenuListItem-D_REpQ5I.js";import"./MenuListDivider-DrZxnaQE.js";import"./MenuItem-B1imJQvG.js";import"./CheckboxUncheckedIcon-C-9o5Dd6.js";import"./RadioUncheckedIcon-CDmFUQLD.js";import"./ItemMedia-DugVfzmk.js";import"./ItemLabel-BfoOP4Wy.js";import"./ItemControls-CHXKCUxj.js";import"./FieldBase-CogQoM8T.js";import"./Typography-Bt_mcOPF.js";import"./Field-BRR7HN6p.js";import"./Label-934WXx_U.js";import"./useMenu-DothR7_q.js";import"./InformationSquare-iA2jjxTV.js";import"./Section-Dyso8U06.js";import"./Flex-BuxRmiXb.js";import"./ButtonGroup-DdVyUcjf.js";import"./Divider-oNank3xP.js";import"./SettingsItem-D7kVdvyN.js";import"./SettingsItemBase-gZbl42gz.js";import"./ItemBase-CChTvHKI.js";import"./ItemLink-JeLOH2gh.js";import"./SettingsModal-BDiqonfw.js";import"./ModalBody-Bpb_TWyS.js";import"./ButtonLabel-nX0uiqLc.js";import"./AccountOrganization-CyrvAZqP.js";import"./Byline-BwQ4Qubi.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
