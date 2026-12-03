var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-C46QQvZW.js";import{S as l}from"./Handshake-Bp__uajN.js";import{S as a}from"./Bell-DgjepiXi.js";import{S as m}from"./Hashtag-C0NLbcY9.js";import{S as c}from"./Files-DyYcD60p.js";import{A as g}from"./AccountListItem-tqLXNNSX.js";import{A as d}from"./AccountListItemDetails-g05UuyFd.js";import{L as u}from"./List-DqXKvQOP.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-BxqO7nTi.js";import"./Input-BCVIyxsJ.js";import"./Avatar-Db2ed2uU.js";import"./AvatarGroup-B4ld7SaB.js";import"./Badge-DeRvBitZ.js";import"./Tooltip-B2JRNLJb.js";import"./Heading-DfsSFnmA.js";import"./useHighlightedText-DWZLfV81.js";import"./ChevronUp-CRgr8MA5.js";import"./ChevronDown-CqkHxWPV.js";import"./ChevronRight-q1S9DEAI.js";import"./HeartFill-D0y_jDaf.js";import"./ContextMenu-AwJRmX2Y.js";import"./useDropdownMenuController-D3mAr8Pa.js";import"./useIsDesktop-i5Kf3Izq.js";import"./Dropdown-N7SOoGhZ.js";import"./SearchField-ChcqUgz-.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DDNGxOIZ.js";import"./MenuListItem-HZo4-9tQ.js";import"./MenuListDivider-DD849hWs.js";import"./MenuItem-BbhjaW6_.js";import"./CheckboxUncheckedIcon-6PpIzf7z.js";import"./RadioUncheckedIcon-DQsB3Wmm.js";import"./ItemMedia-CYdVPzO3.js";import"./ItemLabel-flXe__Nc.js";import"./ItemControls-BtLX3MUI.js";import"./FieldBase-4mwEUztj.js";import"./Typography-DH91-W4s.js";import"./Field-BlB_EjT-.js";import"./Label-Ck_yDBKf.js";import"./useMenu-B8w0UiGS.js";import"./InformationSquare-DqNocXis.js";import"./Section-BdO1JzAc.js";import"./Flex-DTdLgBtO.js";import"./ButtonGroup-B2HuyIlH.js";import"./Divider-DkBMKZtz.js";import"./SettingsItem-DHH9OICB.js";import"./SettingsItemBase-r_sq0rtO.js";import"./ItemBase-Bth31gad.js";import"./ItemLink-DJ5Yy1W2.js";import"./SettingsModal-BHyqNVFz.js";import"./ModalBody-C5beNsP6.js";import"./ButtonLabel-DXL-35iG.js";import"./AccountOrganization-CEBHIxpF.js";import"./Byline-BFHK_2rB.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
