var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-X8MDJgdP.js";import{S as l}from"./Handshake-C-Gz5w9B.js";import{S as a}from"./Bell-Gu3IU0uz.js";import{S as m}from"./Hashtag-DnOc8j-a.js";import{S as c}from"./Files-XedLekI9.js";import{A as g}from"./AccountListItem-D6L7nDUx.js";import{A as d}from"./AccountListItemDetails-qZnCIB_N.js";import{L as u}from"./List-BR-YnAtH.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-CPfVB1fY.js";import"./Input-Dhj8An05.js";import"./Avatar-D8mJ0EyW.js";import"./AvatarGroup-AO7ZTHMV.js";import"./Badge-DH3uT9NW.js";import"./Tooltip-RwQQBcDL.js";import"./Heading-Di-_S6CK.js";import"./useHighlightedText-CChPacHo.js";import"./ChevronUp-zXQwZ-zb.js";import"./ChevronDown-CsyhxCi3.js";import"./ChevronRight-CUG81kIm.js";import"./HeartFill-C7urhEIw.js";import"./ContextMenu-Da6unb2S.js";import"./useDropdownMenuController-DKDPBpRu.js";import"./useIsDesktop-CRxMKBLx.js";import"./Dropdown-BHqPDNxw.js";import"./SearchField-BvV1HwPB.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-xvd-AQNI.js";import"./MenuListItem-DjRGTmX5.js";import"./MenuListDivider-Bd4kG9gQ.js";import"./MenuItem-CpwZhRtM.js";import"./CheckboxUncheckedIcon-C2jsqPDQ.js";import"./RadioUncheckedIcon-vrROYxiL.js";import"./ItemMedia-B3s9dgYi.js";import"./ItemLabel-BtkCvDaY.js";import"./ItemControls-OvPNRcoe.js";import"./FieldBase-BRs6UoTy.js";import"./Typography-XJ-i_00H.js";import"./Field-D-aeTecj.js";import"./Label-CukGX9Ts.js";import"./useMenu-dFakA9Bt.js";import"./InformationSquare-KpKeSCGM.js";import"./Section-UddZoUWs.js";import"./Flex-Bww53x6J.js";import"./ButtonGroup-CjLsgJyE.js";import"./Divider-BiPa7nFK.js";import"./SettingsItem-dpIDINV4.js";import"./SettingsItemBase-BUYQkAze.js";import"./ItemBase-Bx_lePhP.js";import"./ItemLink-CKOM9uzB.js";import"./SettingsModal-DVV8crJh.js";import"./ModalBody-BtltqjTI.js";import"./ButtonLabel-CJnttSBo.js";import"./AccountOrganization-Ba5_ggij.js";import"./Byline-Cc60DbS2.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
