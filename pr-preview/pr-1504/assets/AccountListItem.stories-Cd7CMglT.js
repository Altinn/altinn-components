var s=Object.defineProperty;var e=(i,o)=>s(i,"name",{value:o,configurable:!0});import{a7 as t,c as p}from"./iframe-eMdO7q2L.js";import{S as l}from"./Handshake-CEZ-5-VW.js";import{S as a}from"./Bell-CdAPsTWz.js";import{S as m}from"./Hashtag-DhKQ-VL6.js";import{S as c}from"./Files-DycqC7uf.js";import{A as g}from"./AccountListItem-BS2Zf2TK.js";import{A as d}from"./AccountListItemDetails-BWpVx1Oa.js";import{L as u}from"./List-B1r1-rkV.js";import"./preload-helper-Cc2_yIPf.js";import"./ListItem-JM4lwr90.js";import"./Input-D8EkDnlX.js";import"./Avatar-D6HtZi8H.js";import"./AvatarGroup-5HOYHqNp.js";import"./Badge-ClBwjEw0.js";import"./Tooltip-DeACC6ol.js";import"./Heading-Bu7o2VlL.js";import"./useHighlightedText-CIfMeX9m.js";import"./ChevronUp-CuF6LBLj.js";import"./ChevronDown-DP6F-MJe.js";import"./ChevronRight-wA4vwMx2.js";import"./HeartFill-zVx5wt6d.js";import"./ContextMenu-C4pV8ELe.js";import"./useDropdownMenuController-BvriUmkM.js";import"./useIsDesktop-zi8XLe0W.js";import"./Dropdown-BjhIhgjC.js";import"./SearchField-BLG2NwWf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-HOuuZ2Z1.js";import"./MenuListItem-D--s4h_0.js";import"./MenuListDivider-xophM9cF.js";import"./MenuItem-Cm9NGspS.js";import"./CheckboxUncheckedIcon-CRtI9506.js";import"./RadioUncheckedIcon-SsQdVO-6.js";import"./ItemMedia-C23VFEjv.js";import"./ItemLabel-DtyS_GKD.js";import"./ItemControls-C0oIYWLn.js";import"./FieldBase-HnVNMsq6.js";import"./Typography-C9CurScP.js";import"./Field-DtnnkD_f.js";import"./Label-CnoGwfxQ.js";import"./useMenu-CmPGgMWR.js";import"./InformationSquare-zzP_G_u6.js";import"./Section-CfBij336.js";import"./Flex-DiW2Rk-J.js";import"./ButtonGroup-DpLsyjUl.js";import"./Divider-CVzsq2Vo.js";import"./SettingsItem-BXGz8xSg.js";import"./SettingsItemBase-DX4V9Fu-.js";import"./ItemBase-DDcWvLMS.js";import"./ItemLink-Kt8gLC5N.js";import"./SettingsModal-C5DJ9OlG.js";import"./ModalBody-swxdqW55.js";import"./ButtonLabel-Cg2yk_UA.js";import"./AccountOrganization-DOFL4WUY.js";import"./Byline-BF0r70Nu.js";const bt={title:"Account/AccountListItem",component:g,tags:["autodocs"],parameters:{},args:{icon:{type:"company",name:"Diaspora Bergensis"},title:"Diaspora Bergensis",description:"Org nr. 928914038"},decorators:[i=>t.jsx(u,{children:t.jsx(i,{})})]},r={args:{collapsible:!0}},n={args:{collapsible:!0,expanded:!0,interactive:!1,children:t.jsx(d,{settings:[{id:"1",title:"Rolle og tilganger",value:"Daglig leder",badge:{label:"4 tilganger"},icon:l,linkIcon:!0},{id:"2",title:"Varslinger på SMS",icon:a,badge:{variant:"text",label:"Legg til"},variant:"modal",linkIcon:!0},{id:"2",title:"Varslinger på e-post",value:"mathias@gmail.com",icon:a,badge:{variant:"text",label:"Endre"},variant:"modal",linkIcon:!0},{id:"3",title:"Organisasjonsnummer",value:"XXX XXX XXX",icon:m,as:"button",onClick:e(()=>alert("Org nr. ble kopiert"),"onClick"),controls:t.jsxs(p,{as:"div",size:"xs",variant:"ghost",children:[t.jsx(c,{}),t.jsx("span",{children:"Kopier org. nr"})]})}],organization:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis"},selected:!0,items:[{title:"Diaspora Bergensis",description:"Org nr. 928914038",avatar:{type:"company",name:"Diaspora Bergensis",variant:"outline"}}]}]})}},Xt=["Default","Expanded"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
