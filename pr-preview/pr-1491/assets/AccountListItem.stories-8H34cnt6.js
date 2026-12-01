var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-gBb7SvVZ.js";import{S as l}from"./Handshake-CT9JBtBa.js";import{S as a}from"./Bell-D9qrkS7o.js";import{S as m}from"./Hashtag-BGxjP3QE.js";import{S as c}from"./Files-C6Q-p0Sc.js";import{A as g}from"./AccountListItem-BuuL6QFA.js";import{A as d}from"./AccountListItemDetails-h506sez4.js";import{L as u}from"./List-DDd55V5c.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-CLh7hBL4.js";import"./Input-Bi6jbGKN.js";import"./Avatar-DVZOBGWt.js";import"./AvatarGroup-BcBZegHS.js";import"./Badge-BD5MkZEJ.js";import"./Tooltip-DU6waSLX.js";import"./Heading-CfeHhzT8.js";import"./useHighlightedText-DVjhMGgU.js";import"./ChevronUp-7sJYnfVX.js";import"./ChevronDown-QK6vfRyn.js";import"./ChevronRight-DBjTZtqt.js";import"./HeartFill-BHbZjDK8.js";import"./ContextMenu-DpgPrU9i.js";import"./useDropdownMenuController-CWCxiMYh.js";import"./useIsDesktop-C0DuHpd2.js";import"./Dropdown-NvlEZ_2n.js";import"./SearchField-1aQcExU6.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-B4hoj0if.js";import"./MenuListItem-2DKjYMLC.js";import"./MenuListDivider-Dk2dgDOr.js";import"./MenuItem-DgPQbBHK.js";import"./CheckboxUncheckedIcon-Chd0qL4I.js";import"./RadioUncheckedIcon-BoMxDrIb.js";import"./ItemMedia-cuVCZBQu.js";import"./ItemLabel-rX6TMdca.js";import"./ItemControls-CxBwRPmj.js";import"./FieldBase-DH0e8zYg.js";import"./Typography-B6OxEua6.js";import"./Field-Cir2Hjex.js";import"./Label-C14Hyjf1.js";import"./useMenu-CyKiI9VU.js";import"./InformationSquare-BaYI_bPo.js";import"./Section-3lGM3SJh.js";import"./Flex-KeFZ3m2G.js";import"./ButtonGroup-BhaIxi3x.js";import"./Divider-BScAF4lx.js";import"./SettingsItem-CAUG0Mmw.js";import"./SettingsItemBase-CZP7vO1y.js";import"./ItemBase-Xf0dPM96.js";import"./ItemLink-CdmW6NV5.js";import"./SettingsModal-DE9chLpG.js";import"./ModalBody-7fCWGKHx.js";import"./ButtonLabel-BB2f6plw.js";import"./AccountOrganization-BmCyCbMM.js";import"./Byline-cvLpJMvl.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
