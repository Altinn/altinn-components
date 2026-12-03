var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-C46QQvZW.js";import{u as c}from"./useActivityLogToolbar-DU42EwPX.js";import{M as v,b as x,a as f}from"./ModalBody-C5beNsP6.js";import{A as d}from"./ActivityLogItem-CEFy4A6R.js";import{T as A}from"./Toolbar-XXVoHA4Q.js";import{S as M}from"./Section-BdO1JzAc.js";import{u as L}from"./useProfile-P-jY5SoI.js";import{L as C}from"./Layout-DR5d_SNu.js";import{P as B}from"./PageBase-D_1rR_NI.js";import{H as h}from"./Heading-DfsSFnmA.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-Db2ed2uU.js";import"./AvatarGroup-B4ld7SaB.js";import"./Flex-DTdLgBtO.js";import"./TimelineSegment-B4N01F3n.js";import"./TimelineBase-c0C12-LM.js";import"./TimelineIcon-Bjna-tN-.js";import"./CircleFill-dLBu4n56.js";import"./Byline-BFHK_2rB.js";import"./Typography-DH91-W4s.js";import"./useHighlightedText-DWZLfV81.js";import"./Timeline-PAHVD-Bv.js";import"./TimelineActivity-B5-d-t54.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-D3mAr8Pa.js";import"./useIsDesktop-i5Kf3Izq.js";import"./Dropdown-N7SOoGhZ.js";import"./SearchField-ChcqUgz-.js";import"./MagnifyingGlass-DDNGxOIZ.js";import"./MenuListItem-HZo4-9tQ.js";import"./MenuListDivider-DD849hWs.js";import"./MenuItem-BbhjaW6_.js";import"./CheckboxUncheckedIcon-6PpIzf7z.js";import"./RadioUncheckedIcon-DQsB3Wmm.js";import"./ItemMedia-CYdVPzO3.js";import"./ItemLabel-flXe__Nc.js";import"./ItemControls-BtLX3MUI.js";import"./Badge-DeRvBitZ.js";import"./Tooltip-B2JRNLJb.js";import"./ChevronRight-q1S9DEAI.js";import"./FieldBase-4mwEUztj.js";import"./Field-BlB_EjT-.js";import"./Label-Ck_yDBKf.js";import"./Input-BCVIyxsJ.js";import"./useMenu-B8w0UiGS.js";import"./InformationSquare-DqNocXis.js";import"./Plus-gVBmmShN.js";import"./ButtonGroup-B2HuyIlH.js";import"./ButtonGroupDivider-C4VvOR2z.js";import"./ChevronUpDown-BMAXdMh6.js";import"./ToolbarMenu-B4sOVysc.js";import"./ToolbarSearch-BEnr7h9n.js";import"./useProfileLayout-BxiLonOz.js";import"./HeartFill-D0y_jDaf.js";import"./Bell-DgjepiXi.js";import"./Bookmark-vdKsObYs.js";import"./ClockDashed-BFRp5G6t.js";import"./globalMenu-DcbclF1g.js";import"./PersonCircle-dxv88JXk.js";import"./Buildings2-BbbdiN1N.js";import"./InboxFill-BYGs9OOM.js";import"./MenuGrid-B4dET9N5.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-D11ysELy.js";import"./Trash-B0vwmCp0.js";import"./useLayout-RYQMx49M.js";import"./useLocale-CInP5OIn.js";import"./useAccountMenu-ChChiV7d.js";import"./header-C4VvyhIs.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BjavHnLz.js";import"./CookieBanner-DaHcUonB.js";import"./Link-CMLQmBlW.js";import"./Banner-CrTnNDxz.js";import"./GlobalHeader-DW-FZJ60.js";import"./GlobalAccountButton-Dtp0xOY2.js";import"./ChevronDown-CqkHxWPV.js";import"./Enter-BuBOl-3t.js";import"./GlobalMenuButton-DV4uSz-o.js";import"./MenuHamburger-Du3Par1p.js";import"./ChevronUp-CRgr8MA5.js";import"./AccountSelector-Ca_-JwlI.js";import"./Switch-PT0K6du0.js";import"./AccountMenu-3X8KDaBo.js";import"./GlobalMenu-DFAXfJDT.js";import"./Checkmark-BXSRWwq-.js";import"./ArrowUndo-Dv21T9Sn.js";import"./Globe-BJ6nDEX9.js";import"./BreadcrumbsLink-CtrE5Iaf.js";import"./ArrowRight-_HyypbW7.js";import"./Footer-D1z9rL7_.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
