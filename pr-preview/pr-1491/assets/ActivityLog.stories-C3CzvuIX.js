var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-DLfOOWTo.js";import{u as c}from"./useActivityLogToolbar-B_f5-9gI.js";import{M as v,b as x,a as f}from"./ModalBody-DZDQZIwp.js";import{A as d}from"./ActivityLogItem-dqsfCbFR.js";import{T as A}from"./Toolbar-D2ePb9Pt.js";import{S as M}from"./Section-DwXamR-N.js";import{u as L}from"./useProfile-BscXudHa.js";import{L as C}from"./Layout-BTzWXfLG.js";import{P as B}from"./PageBase--cOaQl4b.js";import{H as h}from"./Heading-bAQlfKwH.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-D9eLnEF_.js";import"./AvatarGroup-BsZkzLry.js";import"./Flex-BxVcQd-l.js";import"./TimelineSegment-LPRf3v_q.js";import"./TimelineBase-BWrCW_Pp.js";import"./TimelineIcon-C6sjgvxp.js";import"./CircleFill-LitMzozS.js";import"./Byline-BdTcrZRI.js";import"./Typography-GQNxs2Vn.js";import"./useHighlightedText-D_NoUF1q.js";import"./Timeline-IXvTWc2W.js";import"./TimelineActivity-jvjGdNbE.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-BlPS2ErQ.js";import"./useIsDesktop-DXa51utF.js";import"./Dropdown-CWqVBjVB.js";import"./SearchField-DGV22b5z.js";import"./MagnifyingGlass-D0rmuYAE.js";import"./MenuListItem-BZTLUmfu.js";import"./MenuListDivider-sF-kGarB.js";import"./MenuItem-wuOZk8N2.js";import"./CheckboxUncheckedIcon-DyYULFBn.js";import"./RadioUncheckedIcon-D-OpABPE.js";import"./ItemMedia-C-jCNWZs.js";import"./ItemLabel-DZ7lG8ES.js";import"./ItemControls-B-UEFAL4.js";import"./Badge-BwbemHH6.js";import"./Tooltip-CJyjWeyZ.js";import"./ChevronRight-DmWnGY6n.js";import"./FieldBase-DToyecXt.js";import"./Field-Bz_pfbKc.js";import"./Label-CdxN8hgX.js";import"./Input-qvejBfuA.js";import"./useMenu-QnBq3Cxf.js";import"./InformationSquare-BYcAZg4a.js";import"./Plus-DxIkfJTn.js";import"./ButtonGroup-DIsiDY8z.js";import"./ButtonGroupDivider-BEjTqTKj.js";import"./ChevronUpDown-BhcJR7jj.js";import"./ToolbarMenu-m3hEjhMT.js";import"./ToolbarSearch-Cgz_c8W0.js";import"./useProfileLayout-w0okmzyS.js";import"./HeartFill-DSPDsz2d.js";import"./Bell-CuiftHBe.js";import"./Bookmark-BNe68UCv.js";import"./ClockDashed-C-xV5Lua.js";import"./localeSwitcher-C4Vqrlxm.js";import"./InboxFill-CPveyGqm.js";import"./PersonGroup-BO0sH4Fa.js";import"./MenuGrid-DZHv46E0.js";import"./Buildings2-B8PNIsZY.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DGFtxfW5.js";import"./Trash-CnzACRv1.js";import"./useLayout-D2kaSzfp.js";import"./useLocale-CK_GgdQ6.js";import"./useAccountMenu-B2DiiqSN.js";import"./header-COqX0woz.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-CXNHxaz7.js";import"./CookieBanner-CeozJPgh.js";import"./Link-Cd0OSgzx.js";import"./Banner-B3hYhzVD.js";import"./GlobalHeader-BbqM9V8r.js";import"./GlobalAccountButton-BldcOCAf.js";import"./ChevronDown-CuygqXBG.js";import"./Enter-qvSReCk4.js";import"./GlobalMenuButton-BC_jODi4.js";import"./MenuHamburger-BkPXG8ES.js";import"./ChevronUp-Diaf7QXs.js";import"./AccountSelector-a5bTgaKg.js";import"./Switch-DOfQ4vKR.js";import"./AccountMenu-CEHYJ0L9.js";import"./GlobalMenu-C8h7LMTi.js";import"./Checkmark-BPPNTJfB.js";import"./ArrowUndo-D7D2pzp0.js";import"./Globe-C0al3WSP.js";import"./BreadcrumbsLink-Cs3x2lAM.js";import"./ArrowRight-9VIoA0iB.js";import"./Footer-Bbd-VJfD.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
