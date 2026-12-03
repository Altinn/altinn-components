var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-DE3weNsq.js";import{S as l}from"./Handshake-S4eg2hj4.js";import{S as a}from"./Bell-HRf296ku.js";import{S as m}from"./Hashtag-DM9o0npT.js";import{S as c}from"./Files-CCWJdnDK.js";import{A as g}from"./AccountListItem-7IyzPatG.js";import{A as d}from"./AccountListItemDetails-B_YsrhZO.js";import{L as u}from"./List-ChyqcQgX.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-D-kUsFxj.js";import"./Input-fUqQbCkm.js";import"./Avatar-uDpqu9cc.js";import"./AvatarGroup-BuRR-Dp6.js";import"./Badge-DY_rRxpo.js";import"./Tooltip-C7SBaYw0.js";import"./Heading-zLtUPi2J.js";import"./useHighlightedText-qT0c7sgl.js";import"./ChevronUp-C4UOaxRZ.js";import"./ChevronDown-CvL1u-l_.js";import"./ChevronRight-CSIQk79Y.js";import"./HeartFill-B_sXYP3D.js";import"./ContextMenu-CqFejv4o.js";import"./useDropdownMenuController-3KXcoxqO.js";import"./useIsDesktop-BS8obDYG.js";import"./Dropdown-BprWOT_6.js";import"./SearchField-Dg7isE39.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C0zvfZgq.js";import"./MenuListItem-V0OKf2R2.js";import"./MenuListDivider-0ula68mm.js";import"./MenuItem-CLWIbR5R.js";import"./CheckboxUncheckedIcon-Eu9Jlwmt.js";import"./RadioUncheckedIcon-CuJ_ctOw.js";import"./ItemMedia-S1C1-pF3.js";import"./ItemLabel-Bbca2Ii_.js";import"./ItemControls-0DSDpvJA.js";import"./FieldBase-DwH3rFVH.js";import"./Typography-BkwdneDT.js";import"./Field-C7uxgCv-.js";import"./Label-DXLgP04D.js";import"./useMenu-CVt8vmOd.js";import"./InformationSquare-WRPWp7dH.js";import"./Section-BCqd4nPP.js";import"./Flex-CkyGYmDm.js";import"./ButtonGroup-BNIdqlLQ.js";import"./Divider-BBEiFm4z.js";import"./SettingsItem-zkGaSqPg.js";import"./SettingsItemBase-Bz2BRNhS.js";import"./ItemBase-CNNJQeku.js";import"./ItemLink-DbBlsqPk.js";import"./SettingsModal-CMbV7YZa.js";import"./ModalBody-CG9KvqNG.js";import"./ButtonLabel-C78m1NGa.js";import"./AccountOrganization-DmpXGsFh.js";import"./Byline-DrwCyyl6.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
