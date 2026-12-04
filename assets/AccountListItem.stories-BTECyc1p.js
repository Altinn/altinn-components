var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-BzcUUwto.js";import{S as l}from"./Handshake-CQjc_RnT.js";import{S as a}from"./Bell-DPobKO9V.js";import{S as m}from"./Hashtag-D0BqCyZa.js";import{S as c}from"./Files-ccBpnofZ.js";import{A as g}from"./AccountListItem-KBsOa0-k.js";import{A as d}from"./AccountListItemDetails-t7YYDUIy.js";import{L as u}from"./List-BR6gFapn.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-CBaY_dSI.js";import"./Input-BHKhPwjq.js";import"./Avatar-UHxEqLrY.js";import"./AvatarGroup-BwF3AUIs.js";import"./Badge-Di-LCXde.js";import"./Tooltip-BwsxdHcQ.js";import"./Heading-CXyqxiQZ.js";import"./useHighlightedText-DwwRnJS3.js";import"./ChevronUp-BoBTzbmv.js";import"./ChevronDown-Cet_AaC4.js";import"./ChevronRight-DVYoaSTg.js";import"./HeartFill-CB8h8HYp.js";import"./ContextMenu-DowKCQEn.js";import"./useDropdownMenuController-DX1iFbeW.js";import"./useIsDesktop-B9TMNZz0.js";import"./Dropdown-BS8fpJNG.js";import"./SearchField-X_fIncPy.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C2GX0qeM.js";import"./MenuListItem-3KQ-KaV-.js";import"./MenuListDivider-sHrTa_WY.js";import"./MenuItem-Cuk7Lsan.js";import"./CheckboxUncheckedIcon-BNT-KSXC.js";import"./RadioUncheckedIcon--pgnvfV7.js";import"./ItemMedia-DA5PUXxx.js";import"./ItemLabel-B5qCtns1.js";import"./ItemControls-pIpdIdSL.js";import"./FieldBase-CDTU3pkl.js";import"./Typography-BM0wOCHE.js";import"./Field-BCp0eTi1.js";import"./Label-yvSeZzgv.js";import"./useMenu-BNU9-_2e.js";import"./InformationSquare-BfcgpWfS.js";import"./Section-B6G-lkEd.js";import"./Flex-Bs_vm4Hn.js";import"./ButtonGroup-8FlY1Cwo.js";import"./Divider-tbsxb0FN.js";import"./SettingsItem-CF2nmcfF.js";import"./SettingsItemBase-De2dawBJ.js";import"./ItemBase-Bv0Bgu5d.js";import"./ItemLink-LEYlvZNU.js";import"./SettingsModal-D6GOZ654.js";import"./ModalBody-CdAgIbNk.js";import"./ButtonLabel-DbO5vsVz.js";import"./AccountOrganization-CHHZzgbF.js";import"./Byline-BWR9J-M7.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
