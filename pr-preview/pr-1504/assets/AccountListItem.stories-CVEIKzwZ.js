var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-CkqiMQsv.js";import{S as m}from"./Handshake-1Ldge2XM.js";import{S as a}from"./Bell-B5sYgFiE.js";import{S as l}from"./Hashtag-DwJfyZm2.js";import{S as c}from"./Files-DoT7so9J.js";import{A as g}from"./AccountListItem-CbqPMWtt.js";import{A as d}from"./AccountListItemDetails-B0X7wYRQ.js";import{L as u}from"./List-jWg8JQPU.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-CoCGdkjr.js";import"./Input-DExISFx0.js";import"./Avatar-DvNIU9bp.js";import"./AvatarGroup-Bhb4_dqz.js";import"./Badge-Dbv9xWpo.js";import"./Tooltip-DsuQluvn.js";import"./Heading-DwvmWq88.js";import"./useHighlightedText-CF_je7cw.js";import"./ChevronUp-DRst_cf3.js";import"./ChevronDown-do-xdBL7.js";import"./ChevronRight-Jp6UhnEM.js";import"./HeartFill-661mVyCj.js";import"./Heart-BapdbkTe.js";import"./ContextMenu-XUPKUaaO.js";import"./useDropdownMenuController-CaMtMQbm.js";import"./useIsDesktop-DVBb-A1H.js";import"./Dropdown-CsJi7u9B.js";import"./SearchField-DSYMQU3Q.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-Bshvr8IZ.js";import"./MenuListItem-pQV393xO.js";import"./MenuListDivider-BUodrDDz.js";import"./MenuItem-CXsZ53oR.js";import"./CheckboxUncheckedIcon-CtmeitPf.js";import"./RadioUncheckedIcon-BI-IHeMh.js";import"./ItemMedia--1Jj_rai.js";import"./ItemLabel-B4WFaZZx.js";import"./ItemControls-CAAVfzkF.js";import"./FieldBase-B7WAWfiy.js";import"./Typography-7epzFWZS.js";import"./Field-jowCmO7C.js";import"./Label-CVdzzY85.js";import"./useMenu-QWMPawDe.js";import"./InformationSquare-DQkLJ9QQ.js";import"./Section-D4ehU9d6.js";import"./Flex-BPUfJbvq.js";import"./ButtonGroup-D3Pa3EBd.js";import"./Divider-d2Bu7src.js";import"./SettingsItem-j2Syr9C0.js";import"./SettingsItemBase-DgkyLGzr.js";import"./ItemBase-DOvT4Ny7.js";import"./ItemLink-vTMmuGYe.js";import"./SettingsModal-DYKX17f8.js";import"./ModalBody-wOoKBJui.js";import"./ButtonLabel-DqYShlCq.js";import"./AccountOrganization-C-k37o3y.js";import"./Byline-hf5c5sGX.js";const Xt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:m,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:l,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},It=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
