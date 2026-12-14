var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-BzTadBdq.js";import{S as m}from"./Handshake-AjlfClkP.js";import{S as a}from"./Bell-UK_DaHxU.js";import{S as l}from"./Hashtag-DUTGtRXv.js";import{S as c}from"./Files-C90eC88L.js";import{A as g}from"./AccountListItem-BPE_DJRi.js";import{A as d}from"./AccountListItemDetails-CwZR7Jol.js";import{L as u}from"./List-C4ikZKuj.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-DGj-aRfy.js";import"./Input-BEaeByHB.js";import"./Avatar-B1bjREnU.js";import"./AvatarGroup-Cvx3p0Il.js";import"./Badge-CcmRIB2k.js";import"./Tooltip-BZdShAYi.js";import"./Heading-BITdvUGz.js";import"./useHighlightedText-BLLPlp4i.js";import"./ChevronUp--cSDqQKb.js";import"./ChevronDown-CQTTc4jo.js";import"./ChevronRight-CX1ZbGgp.js";import"./HeartFill-DffLMbwG.js";import"./Heart-P-ahVE2s.js";import"./ContextMenu-0sz373MH.js";import"./useDropdownMenuController-D3OpFsVF.js";import"./useIsDesktop-Deb3ax5o.js";import"./Dropdown-DHRmFiqW.js";import"./SearchField-nWw5PXzq.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C0b0fYnc.js";import"./MenuListItem-S9Ob5Z_V.js";import"./MenuListDivider-Ctffnw_r.js";import"./MenuItem-Dok3SMMS.js";import"./CheckboxUncheckedIcon-CaZ75IHu.js";import"./RadioUncheckedIcon-D2az9edA.js";import"./ItemMedia-KpN8XAMp.js";import"./ItemLabel-BUzchRbU.js";import"./ItemControls-DBUVt_su.js";import"./FieldBase-BESwz8DA.js";import"./Typography-BuGsEQwU.js";import"./Field-BdhKfOzO.js";import"./Label-JBktm_6N.js";import"./useMenu-BEgBWHZn.js";import"./InformationSquare-BkO1UQvQ.js";import"./Section-DakZot5m.js";import"./Flex-B7J249iH.js";import"./ButtonGroup-FoJ9ZU9J.js";import"./Divider-LPjfaQIm.js";import"./SettingsItem-BjQSBjZa.js";import"./SettingsItemBase-C6rEBX-w.js";import"./ItemBase-79oCCgQQ.js";import"./ItemLink-CD4HYHGc.js";import"./SettingsModal-CFQQPe0J.js";import"./ModalBody-CkNsrklp.js";import"./ButtonLabel-7vmG44jB.js";import"./AccountOrganization-Cy6imKXB.js";import"./Byline-e8EKdB-x.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
