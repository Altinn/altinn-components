var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-D0AVSsIM.js";import{S as l}from"./Handshake-Dec0iydg.js";import{S as a}from"./Bell-TyI_wn4s.js";import{S as m}from"./Hashtag-r1ij1cUz.js";import{S as c}from"./Files-CLnU_lFy.js";import{A as g}from"./AccountListItem-B4r8S4Bs.js";import{A as d}from"./AccountListItemDetails-hdpv3B1K.js";import{L as u}from"./List-B9Lksau6.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-J2MoWJKX.js";import"./Input-CYXNDAge.js";import"./Avatar-BrHKixfg.js";import"./AvatarGroup-DBXe_5a3.js";import"./Badge-BfMQ_pNZ.js";import"./Tooltip-1CbRJbcx.js";import"./Heading-DzNY6hRR.js";import"./useHighlightedText-S41AchPC.js";import"./ChevronUp-D7cQ_jlS.js";import"./ChevronDown-B4wtr0Bl.js";import"./ChevronRight-Bsq0_UBG.js";import"./HeartFill-YTit9dbP.js";import"./ContextMenu-BPGD0HdM.js";import"./useDropdownMenuController-DdCk2Foo.js";import"./useIsDesktop-BgH5MKYX.js";import"./Dropdown-B5z3crhq.js";import"./SearchField-D3uBw2oe.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CPc5kIN1.js";import"./MenuListItem-BtapDzdC.js";import"./MenuListDivider-CzJLhTWM.js";import"./MenuItem-COEIlTu4.js";import"./CheckboxUncheckedIcon-Cm90Hh4s.js";import"./RadioUncheckedIcon-BmOe51uF.js";import"./ItemMedia-2Ju-ye6a.js";import"./ItemLabel-DlyOcro8.js";import"./ItemControls-Ce5s5cuG.js";import"./FieldBase-DYdly_pT.js";import"./Typography-Bg4MfwXH.js";import"./Field-CDKd5Nzp.js";import"./Label-BBv5ubHY.js";import"./useMenu-B7wf7qUu.js";import"./InformationSquare-6ro7vjFy.js";import"./Section-B_Hrbem9.js";import"./Flex-UNZ9vlnh.js";import"./ButtonGroup-CmuOQBqc.js";import"./Divider-BNso3je6.js";import"./SettingsItem-C3fy8-h2.js";import"./SettingsItemBase-Cn0K-quC.js";import"./ItemBase-DdQYQrcN.js";import"./ItemLink-BWBcY0QC.js";import"./SettingsModal-BX4wUlgq.js";import"./ModalBody-BR5nPH8C.js";import"./ButtonLabel-C8A0haf0.js";import"./AccountOrganization-Dt7yMA9p.js";import"./Byline-D-VF9fht.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
