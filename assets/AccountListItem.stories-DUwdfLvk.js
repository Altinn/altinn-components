var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-ECh6I65M.js";import{S as l}from"./Handshake-Ds7vSU-K.js";import{S as a}from"./Bell-DYTP1GV1.js";import{S as m}from"./Hashtag-CnPmjL-Z.js";import{S as c}from"./Files-DxT4Zjto.js";import{A as g}from"./AccountListItem-BmP2fJst.js";import{A as d}from"./AccountListItemDetails-OQkolCKD.js";import{L as u}from"./List-Dzyupewr.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-Dg4b_4d6.js";import"./Input-DOv10o5l.js";import"./Avatar-Lpn5cNSv.js";import"./AvatarGroup-ROrb_UQN.js";import"./Badge-B8D6Ty8C.js";import"./Tooltip-BfUi6ubS.js";import"./Heading-lWNBrLrt.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./ChevronUp-DQmK1GAk.js";import"./ChevronDown-XO8U9x7M.js";import"./ChevronRight-CJJwH2do.js";import"./HeartFill-Cq4B7ucR.js";import"./ContextMenu-BryKL7T1.js";import"./useDropdownMenuController-8zO2mhaY.js";import"./useIsDesktop-C0ADKRyu.js";import"./Dropdown-BisUZhJB.js";import"./SearchField-qwcJV716.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-Cb-jR0gY.js";import"./MenuListItem-Bvt3xHGD.js";import"./MenuListDivider-Ds28Qy3C.js";import"./MenuItem-CKTrW2Xp.js";import"./CheckboxUncheckedIcon-l7DBa43o.js";import"./RadioUncheckedIcon-kDxYPAps.js";import"./ItemMedia-5BF0NOYS.js";import"./ItemLabel-B6_-4FO9.js";import"./ItemControls-CFTXq8QA.js";import"./FieldBase-B5WtmU8r.js";import"./Typography-B5fIEvsu.js";import"./Field-C7eCcFzP.js";import"./Label-B5mqGHVC.js";import"./useMenu-C6fE-NuO.js";import"./InformationSquare-x_Jk96M-.js";import"./Section-CwZw6SXP.js";import"./Flex-Bi05-Rf6.js";import"./ButtonGroup-kSBwwl0f.js";import"./Divider-CiBdOiSP.js";import"./SettingsItem-psOvoe8P.js";import"./SettingsItemBase-mrATix_h.js";import"./ItemBase-C1Nqcpp5.js";import"./ItemLink-Pmpi5VVa.js";import"./SettingsModal-DIAwXFyN.js";import"./ModalBody-BrMstPzf.js";import"./ButtonLabel-Ble24Igz.js";import"./AccountOrganization-DCU9u_uP.js";import"./Byline-DFCZ3dzp.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
