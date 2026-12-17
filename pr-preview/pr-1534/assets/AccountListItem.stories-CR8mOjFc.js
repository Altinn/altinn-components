var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a8 as t,c as p}from"./iframe-CAAaziJe.js";import{S as m}from"./Handshake-C-YCVUgi.js";import{S as a}from"./Bell-Bejwj_Ta.js";import{S as l}from"./Hashtag-3FVqpniE.js";import{S as c}from"./Files-CpcNuwyC.js";import{A as g}from"./AccountListItem-CI9odD3J.js";import{A as d}from"./AccountListItemDetails-Y9wjst_s.js";import{L as u}from"./List-n8_GIVmZ.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-y8VzSKU_.js";import"./Input-dwLRjzZg.js";import"./Avatar-DcxqhCqt.js";import"./AvatarGroup-B4M1xFOS.js";import"./Badge-CgkfBtxH.js";import"./Tooltip-BodCEiSC.js";import"./Heading-B6yUICpu.js";import"./useHighlightedText-D_pgxdaO.js";import"./ChevronUp-DldFxaOh.js";import"./ChevronDown-CsEChLqM.js";import"./ChevronRight-BD6CsJFs.js";import"./HeartFill-C2KC06N2.js";import"./Heart-DyJ-z-cp.js";import"./ContextMenu-C_rsKeNp.js";import"./useIsDesktop-D3SRciC_.js";import"./useDropdownMenuController-hnRK2Z9i.js";import"./SearchField-DvcktV41.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-xW4qx__m.js";import"./MenuListItem-BpPaYnXa.js";import"./MenuListDivider-BvNs-fgq.js";import"./MenuItem-DcmANMN0.js";import"./CheckboxUncheckedIcon-BQUgemmo.js";import"./RadioUncheckedIcon-ZVOQGOJ9.js";import"./ItemMedia-BHQcFyS6.js";import"./ItemLabel-CgK4yhQs.js";import"./ItemControls-CxL0FHMI.js";import"./FieldBase-Df3ldyKe.js";import"./Typography-LRbnna7P.js";import"./Field-BYw4vKO6.js";import"./Label-Bt85vxI4.js";import"./useMenu-Bub3arbl.js";import"./InformationSquare-8hDusxul.js";import"./Dropdown-czOnSJbd.js";import"./Section-ChOBpPNu.js";import"./Flex-D3V8aRtO.js";import"./ButtonGroup-D1JW3iB3.js";import"./Divider-DGC2RrIH.js";import"./SettingsItem-D5Ilb122.js";import"./SettingsItemBase-5N8KNw8n.js";import"./ItemBase-buBbv1eB.js";import"./ItemLink-BZYn9iLs.js";import"./SettingsModal-Burpde0k.js";import"./ModalBody-Sv0HOMoR.js";import"./ButtonLabel-C-l0iHZc.js";import"./AccountOrganization-Bx6D3Mwi.js";import"./Byline-DEVGhC9c.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
