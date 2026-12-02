var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-B8utoYo0.js";import{u as c}from"./useActivityLogToolbar-B2lY4uEj.js";import{M as v,b as x,a as f}from"./ModalBody-Bb3wYGlb.js";import{A as d}from"./ActivityLogItem-BiUEEVCL.js";import{T as A}from"./Toolbar-BZYY9Nii.js";import{S as M}from"./Section-CbEUrWVH.js";import{u as L}from"./useProfile-BvbTHJMx.js";import{L as C}from"./Layout-Dmc5Ftll.js";import{P as B}from"./PageBase-DQ39rGbO.js";import{H as h}from"./Heading-Divs6mXS.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DXqPgzWI.js";import"./AvatarGroup-aK2KD3X_.js";import"./Flex-BmmdMY4O.js";import"./TimelineSegment-DhMHZtJd.js";import"./TimelineBase-BYg31R2P.js";import"./TimelineIcon-CfCmzneP.js";import"./CircleFill-Di37UvWY.js";import"./Byline-J3WtxCmX.js";import"./Typography-BxPbgolM.js";import"./useHighlightedText-fDxSU65G.js";import"./Timeline-Bb907KGk.js";import"./TimelineActivity-D71wDYzM.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-DSqjL8qc.js";import"./useIsDesktop-CXslUk8X.js";import"./Dropdown-tmzFdUs8.js";import"./SearchField-BObnmkmm.js";import"./MagnifyingGlass-CgNhSjdO.js";import"./MenuListItem-BZLPucXN.js";import"./MenuListDivider-DJbTL-6H.js";import"./MenuItem-CxNLObb1.js";import"./CheckboxUncheckedIcon-D0GSZFo7.js";import"./RadioUncheckedIcon-x6IafrMt.js";import"./ItemMedia-C56hfUO8.js";import"./ItemLabel-DY5evclM.js";import"./ItemControls-B_PbDs4h.js";import"./Badge-BsyWH5lJ.js";import"./Tooltip-CJoiVD-_.js";import"./ChevronRight-ByVeCvUn.js";import"./FieldBase-mICxAFrZ.js";import"./Field-DbtwryVI.js";import"./Label-HdxKTN0T.js";import"./Input-B6uTckM8.js";import"./useMenu-O9pm3ooH.js";import"./InformationSquare-Dr9TtyBw.js";import"./Plus-u-ZHEW5t.js";import"./ButtonGroup-XTTCsTik.js";import"./ButtonGroupDivider-CmKksdVz.js";import"./ChevronUpDown-DstHTLxq.js";import"./ToolbarMenu-KRrUhs-c.js";import"./ToolbarSearch-_TRjSkvr.js";import"./useProfileLayout-C3gRGkHY.js";import"./HeartFill-BsehH2yY.js";import"./Bell-DdeySvuH.js";import"./Bookmark-BoEv4y-B.js";import"./ClockDashed-CBAgHI7V.js";import"./globalMenu-ml6Sk76E.js";import"./PersonCircle-Al7MM8ig.js";import"./Buildings2-CivdCMR-.js";import"./InboxFill-B_4z_s87.js";import"./MenuGrid-Cekf-Soj.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BR4WnAj9.js";import"./Trash-BW51Y-sC.js";import"./useLayout-DV8aNx45.js";import"./useLocale-CFlELEve.js";import"./useAccountMenu-C27OPl1W.js";import"./header-2EG_cRmr.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-C9s3gmwl.js";import"./CookieBanner-D3ogR2d6.js";import"./Link-D_9sRSt8.js";import"./Banner-k7Ja9stm.js";import"./GlobalHeader-DHtCjglQ.js";import"./GlobalAccountButton-DHz0LWDV.js";import"./ChevronDown-CRfMudYP.js";import"./Enter-C5iWuB-n.js";import"./GlobalMenuButton-DD-4qn4U.js";import"./MenuHamburger--8sI_rok.js";import"./ChevronUp-C5pPCkgu.js";import"./AccountSelector-DSUdQp_j.js";import"./Switch-BGm2peNJ.js";import"./AccountMenu-gUGgFaK_.js";import"./GlobalMenu-BNtd8FDG.js";import"./Checkmark-BQQzSGGl.js";import"./ArrowUndo-CMUUibaN.js";import"./Globe-DY5os9vi.js";import"./BreadcrumbsLink-C4BbW2LQ.js";import"./ArrowRight-DdyKIw1s.js";import"./Footer-BllJZ19V.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
