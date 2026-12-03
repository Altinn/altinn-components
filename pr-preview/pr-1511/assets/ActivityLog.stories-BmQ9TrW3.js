var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-BhAxpwwN.js";import{u as c}from"./useActivityLogToolbar-E35tDsvE.js";import{M as v,b as x,a as f}from"./ModalBody-CE3ntHGy.js";import{A as d}from"./ActivityLogItem-CcsSWNjD.js";import{T as A}from"./Toolbar-D7m1Y47X.js";import{S as M}from"./Section-Dm7XHRzb.js";import{u as L}from"./useProfile-Bwy2FyJp.js";import{L as C}from"./Layout-uu51vwgF.js";import{P as B}from"./PageBase-f9t4se1g.js";import{H as h}from"./Heading-DBYMcYob.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-D1tediEs.js";import"./AvatarGroup-zgDfX9Aa.js";import"./Flex-ygVVEuiF.js";import"./TimelineSegment-Dxu-pTGo.js";import"./TimelineBase-C07DZ6HO.js";import"./TimelineIcon--k6ZwaxV.js";import"./CircleFill-CcxtPwgu.js";import"./Byline-D7wcAC5r.js";import"./Typography-Dxw402H9.js";import"./useHighlightedText-xGC5TId5.js";import"./Timeline-BNqNBSSn.js";import"./TimelineActivity-CZ1qIGlb.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-Dl-FnX5z.js";import"./useIsDesktop-D1tvvB2c.js";import"./Dropdown-lhnDSgFn.js";import"./SearchField-DJvIzKXl.js";import"./MagnifyingGlass-Cm583tfe.js";import"./MenuListItem-DtlGHvbM.js";import"./MenuListDivider-1oY0_8YY.js";import"./MenuItem-BS4adxBC.js";import"./CheckboxUncheckedIcon-Bg1jMx-3.js";import"./RadioUncheckedIcon-D1LxSpMT.js";import"./ItemMedia-CKxaYzQI.js";import"./ItemLabel-BsdUlbvs.js";import"./ItemControls-BgBj9WEp.js";import"./Badge-fCjihXpC.js";import"./Tooltip-DrQTouNH.js";import"./ChevronRight-BvjCdpjH.js";import"./FieldBase-Ce54exsC.js";import"./Field-NTx34InA.js";import"./Label-EZYoT7Nx.js";import"./Input-DTP9R3Ef.js";import"./useMenu-RlBuyGAx.js";import"./InformationSquare-BSi_Tl5E.js";import"./Plus-CaNnYrpo.js";import"./ButtonGroup-CqBFTh8e.js";import"./ButtonGroupDivider-B1IYZI5e.js";import"./ChevronUpDown-CwKJd7SV.js";import"./ToolbarMenu-CMBt0IzD.js";import"./ToolbarSearch-BDgI-fZ6.js";import"./useProfileLayout-BqMtfSKo.js";import"./HeartFill-CmTLVZga.js";import"./Bell-D-UVJHpE.js";import"./Bookmark-D5JwWs5U.js";import"./ClockDashed-Bh-Vzfvp.js";import"./globalMenu-DYCFH3ks.js";import"./PersonCircle-DdGcP8ae.js";import"./Buildings2-G22MCKPS.js";import"./InboxFill-BbDn4x5X.js";import"./MenuGrid-CnZY2qFe.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-D2ztmKNi.js";import"./Trash-uzN9XgeS.js";import"./useLayout-C9NfxyQQ.js";import"./useLocale-CSBgNC9g.js";import"./useAccountMenu-BL_lTCHa.js";import"./header-DEU9ZM5l.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-DZEDkh-v.js";import"./CookieBanner-CGKE61en.js";import"./Link-B7XLgrDN.js";import"./Banner-CU5XQCO2.js";import"./GlobalHeader-BH4ku91k.js";import"./GlobalAccountButton-B9KzloWf.js";import"./ChevronDown-B6bH2viv.js";import"./Enter-5lzaMMuX.js";import"./GlobalMenuButton-B6cjfyOM.js";import"./MenuHamburger--RXqtayy.js";import"./ChevronUp-DFsfhgtd.js";import"./AccountSelector-_CPJuK0O.js";import"./Switch-BOt6kIuz.js";import"./AccountMenu-B64haJsa.js";import"./GlobalMenu-ByN3OtKT.js";import"./Checkmark--tiVqM0D.js";import"./ArrowUndo-kkHfDyOp.js";import"./Globe-B_jhAkqY.js";import"./BreadcrumbsLink-B0tHUWg4.js";import"./ArrowRight-Bg-cwEzP.js";import"./Footer-CpXVQe-E.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useActivityLog();
  return <ActivityLog items={items} />;
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  const {
    toolbar,
    items
  } = useActivityLog();
  return <Section spacing={6}>
      <Toolbar {...toolbar} />
      <ActivityLog items={items} />
    </Section>;
}`,...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    layout
  } = useProfile({
    pageId: 'activity-log'
  });
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Aktivitetslogg
        </Heading>
        <Controlled />
      </PageBase>
    </Layout>;
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useActivityLog();
  const [open, setOpen] = useState<boolean>(true);
  const onClose = () => {
    setOpen(false);
  };
  return <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <ModalBase open={open} onClose={onClose} variant="content">
        <ModalHeader title="Aktivitetslogg for dialog" onClose={onClose} />
        <ModalBody>
          <ActivityLog items={items} />
        </ModalBody>
      </ModalBase>
    </>;
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
  const {
    toolbar,
    items
  } = useActivityLog();
  const [open, setOpen] = useState<boolean>(true);
  const onClose = () => {
    setOpen(false);
  };
  return <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <ModalBase open={open} onClose={onClose} variant="content">
        <ModalHeader title="Aktivitetslogg for dialog" onClose={onClose} sticky={false} />
        <ModalBody>
          <div style={{
          position: 'sticky',
          top: '1.5em',
          zIndex: 2
        }}>
            <Toolbar {...toolbar} />
          </div>
          <ActivityLog items={items} />
        </ModalBody>
      </ModalBase>
    </>;
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,gt as __namedExportsOrder,ut as default};
