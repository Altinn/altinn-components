var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-DZguErzD.js";import{u as c}from"./useActivityLogToolbar-Bvp0Z9Ck.js";import{M as y,b as f,a as x}from"./ModalBody-pKkWuRBA.js";import{A as d}from"./ActivityLogItem-CeV_3O6m.js";import{T as A}from"./Toolbar-B5KeHWnS.js";import{S as M}from"./Section-CMGm8ohA.js";import{u as L}from"./useProfile-C-r5Zyrs.js";import{L as C}from"./Layout-iVoTZD4Y.js";import{P as k}from"./PageBase-BUWTdxD1.js";import{H as B}from"./Heading-CqOk9Q0G.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-CTkGL9bv.js";import"./AvatarGroup-mTr_Maj-.js";import"./Flex-CIxbI3JB.js";import"./TimelineSegment-B2dMa392.js";import"./TimelineBase-Dex7CvSV.js";import"./TimelineIcon-Dxel81Li.js";import"./CircleFill-IGlMo6Ed.js";import"./Byline-C8UhfCNm.js";import"./Typography-BlvnJhEr.js";import"./useHighlightedText-4Wp3wzqw.js";import"./Timeline-gpvQfeTS.js";import"./TimelineActivity-CeHlGcFS.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-5ZTfilfA.js";import"./useIsDesktop-B0z95R1z.js";import"./Dropdown-CB1VPJOx.js";import"./SearchField-CxlhZqqG.js";import"./MagnifyingGlass-DOsZ6vwN.js";import"./MenuListItem-Dy8yEOL1.js";import"./MenuListDivider-DcNMbKhB.js";import"./MenuItem-DCVIeuA8.js";import"./CheckboxUncheckedIcon-TvKRWumn.js";import"./RadioUncheckedIcon-CdicKaWz.js";import"./ItemMedia-DVKRXqIX.js";import"./ItemLabel-CpQFjx9b.js";import"./ItemControls-q_b_QMc2.js";import"./Badge-BX4fATgj.js";import"./Tooltip-Cn2i6NPo.js";import"./ChevronRight-33lnCqNV.js";import"./FieldBase-z1hWWkBS.js";import"./Field-DBn0narb.js";import"./Label-OeGlvs-L.js";import"./Input-DhDIWdtc.js";import"./useMenu-CcCwYheo.js";import"./InformationSquare-IxslmsM5.js";import"./Plus-BgYOBYLW.js";import"./ButtonGroup-BPdanUe3.js";import"./ButtonGroupDivider-d91OjfI9.js";import"./ChevronUpDown-Bjd3oIA6.js";import"./ToolbarMenu-vMiqmU_q.js";import"./ToolbarSearch-CYLEGHlt.js";import"./useProfileLayout-CmIp9vcR.js";import"./HeartFill-Dz0Czm81.js";import"./Bell-fp92NUCN.js";import"./Bookmark-8Z6qqSH-.js";import"./ClockDashed-B6eJmwqF.js";import"./localeSwitcher-DV9qlJLx.js";import"./InboxFill-CnXus8C1.js";import"./PersonGroup-DJZI4KzF.js";import"./MenuGrid-CnjgOFa7.js";import"./Buildings2-Y3veIlAc.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CaC8jsQ6.js";import"./Trash-B1QQEmkd.js";import"./useLayout-DePmzV04.js";import"./useLocale-DWjE8bkk.js";import"./useAccountMenu-CcpjXvDJ.js";import"./header-CB8k5vlD.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-CgIDfFMo.js";import"./CookieBanner-BBYDJyA1.js";import"./Link-DP_ye8ek.js";import"./Banner-DRl-fgqS.js";import"./GlobalHeader-DVmmeLbF.js";import"./GlobalAccountButton-0EgSifLu.js";import"./ChevronDown-CD729TmQ.js";import"./Enter-BLYaM1O-.js";import"./GlobalMenuButton-BKEDBSJy.js";import"./MenuHamburger-DcBrbV37.js";import"./ChevronUp-DM4Y-uuK.js";import"./AccountSelector-Bc-REaDm.js";import"./Switch-Cs6OTGcE.js";import"./AccountMenu-C1yivdRC.js";import"./GlobalMenu-BhzNBHr8.js";import"./Checkmark-BzntYmD6.js";import"./ArrowUndo-B9VQW9Lt.js";import"./Globe-CKJBLM0D.js";import"./BreadcrumbsLink-DV0bGdsz.js";import"./ArrowRight-CCH0NMEO.js";import"./Footer-U6mxdNec.js";const gt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
      <ModalBase aria-label="Aktivitetslogg for dialog" open={open} onClose={onClose} variant="content">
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
      <ModalBase aria-label="Aktivitetslogg for dialog" open={open} onClose={onClose} variant="content">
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
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,ut as __namedExportsOrder,gt as default};
