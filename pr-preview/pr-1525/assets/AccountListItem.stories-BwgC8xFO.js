var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-CKI-OX2s.js";import{S as m}from"./Handshake-GCmq2AnF.js";import{S as a}from"./Bell-BcJcj0wC.js";import{S as l}from"./Hashtag-D8s6nEpX.js";import{S as c}from"./Files-BgM4Yw0U.js";import{A as g}from"./AccountListItem-P-_ZeUy7.js";import{A as d}from"./AccountListItemDetails-Cci2Cq8u.js";import{L as u}from"./List-DgE6kOCh.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-CcHm8xt6.js";import"./Input-DHbXH0x7.js";import"./Avatar-BqTjEelF.js";import"./AvatarGroup-BVfQcsJT.js";import"./Badge-DbM_nK8I.js";import"./Tooltip-D1UOAZhd.js";import"./Heading-V6MiKGZq.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./ChevronUp-CC7IMpU8.js";import"./ChevronDown-_d1l42R-.js";import"./ChevronRight-DVH7aVaa.js";import"./HeartFill-Bw0x0Zn1.js";import"./Heart-CvsNClum.js";import"./ContextMenu-DotZqqjT.js";import"./useDropdownMenuController-mUjSgD74.js";import"./useIsDesktop-BeECfYmu.js";import"./Dropdown-BiLHAYPa.js";import"./SearchField-BFppGNn9.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CtIKN9j2.js";import"./MenuListItem-BX06yNfe.js";import"./MenuListDivider-Dd6lPlvj.js";import"./MenuItem-DPcZrOXB.js";import"./CheckboxUncheckedIcon-KnZ8oly4.js";import"./RadioUncheckedIcon-CN500Swl.js";import"./ItemMedia-Al-3C92r.js";import"./ItemLabel-ByTDXDYP.js";import"./ItemControls-DEFzT1Hd.js";import"./FieldBase-DyV6g92Z.js";import"./Typography-DRzNNwHe.js";import"./Field-CAtpJ6Dd.js";import"./Label-BjuzHmaO.js";import"./useMenu-C910i1Kj.js";import"./InformationSquare-aCo3-Nmq.js";import"./Section-D9xhBcz7.js";import"./Flex-BiYkMix8.js";import"./ButtonGroup-CdPSOuJj.js";import"./Divider-Dj5rinyp.js";import"./SettingsItem-raqMiL-_.js";import"./SettingsItemBase-BhMs3fgL.js";import"./ItemBase-C78q8dgr.js";import"./ItemLink-CGxwEfZ8.js";import"./SettingsModal-D03P24QK.js";import"./ModalBody-z-FrfCKW.js";import"./ButtonLabel-DTr-4Kyk.js";import"./AccountOrganization-L-3mGh4b.js";import"./Byline-Dgqj5RK9.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
