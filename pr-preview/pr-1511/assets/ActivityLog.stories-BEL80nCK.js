var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-CS2a31VR.js";import{u as c}from"./useActivityLogToolbar-PwmSMxcu.js";import{M as v,b as x,a as f}from"./ModalBody-CBhu1EUU.js";import{A as d}from"./ActivityLogItem-CiEqg1FF.js";import{T as A}from"./Toolbar-C8ocqr1V.js";import{S as M}from"./Section-BVrInjem.js";import{u as L}from"./useProfile-BuXh3Mxt.js";import{L as C}from"./Layout-dYNEF90t.js";import{P as B}from"./PageBase--gkyGPOh.js";import{H as h}from"./Heading-1pDV3dSx.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-B7YTRPQT.js";import"./AvatarGroup-CtVgCRr4.js";import"./Flex-ujql-u-R.js";import"./TimelineSegment-CxoHwMb1.js";import"./TimelineBase-CqLd_pOX.js";import"./TimelineIcon-CTj7nOCI.js";import"./CircleFill-Fj2vGgdh.js";import"./Byline-BaN6Xc4e.js";import"./Typography-BLsyzTEk.js";import"./useHighlightedText-r3TdoBh6.js";import"./Timeline-xH6k-Igs.js";import"./TimelineActivity-Dq0j7ast.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-DDcLAPx4.js";import"./useIsDesktop-5jh3v3no.js";import"./Dropdown-B27qmHm4.js";import"./SearchField-D6ewJEq_.js";import"./MagnifyingGlass-DyM0zQcd.js";import"./MenuListItem-C--FMvvO.js";import"./MenuListDivider-C5vk67JO.js";import"./MenuItem-Da6o3Lh-.js";import"./CheckboxUncheckedIcon-Xn3Phoo5.js";import"./RadioUncheckedIcon-BOpcVtGN.js";import"./ItemMedia-CXgNI3RQ.js";import"./ItemLabel-DdXa5IgR.js";import"./ItemControls-BruSQbB7.js";import"./Badge-CB_RsKFM.js";import"./Tooltip-D78uT3uj.js";import"./ChevronRight-QIAe1ayV.js";import"./FieldBase-B2bx557g.js";import"./Field-VQIQBcxE.js";import"./Label-CPnyaMWI.js";import"./Input-Dn9WGicS.js";import"./useMenu-CCVX8wQh.js";import"./InformationSquare-CxRWPv8J.js";import"./Plus-ar2dVQ5X.js";import"./ButtonGroup-Dho5rxXI.js";import"./ButtonGroupDivider-BY81H6IH.js";import"./ChevronUpDown-ImwUv-If.js";import"./ToolbarMenu-BGHBDeXB.js";import"./ToolbarSearch-DZlH07Q9.js";import"./useProfileLayout-B7T1R7vU.js";import"./HeartFill-Dbmg4M08.js";import"./Bell-DUbf8bF2.js";import"./Bookmark-DIcAjQ8N.js";import"./ClockDashed-DK0I8Hq2.js";import"./globalMenu-DOjW0MYA.js";import"./PersonCircle-FmCFCBx4.js";import"./Buildings2-DqobwE_E.js";import"./InboxFill-DekSYTeb.js";import"./MenuGrid-BdfyxmHl.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DS_A1Cz7.js";import"./Trash-DROnZ0ky.js";import"./useLayout-tsVjvQ99.js";import"./useLocale-DOxXmpo_.js";import"./useAccountMenu-Cj2HenWZ.js";import"./header-CnrmZHYo.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-CmT70oxX.js";import"./CookieBanner-b4gY-hzu.js";import"./Link-CPPBrRAh.js";import"./Banner-Cwr3L5Rp.js";import"./GlobalHeader-C-hdtY81.js";import"./GlobalAccountButton-CdZHjCWV.js";import"./ChevronDown-O2uTkpgu.js";import"./Enter-CW-Un4KN.js";import"./GlobalMenuButton-t_UaxU8Z.js";import"./MenuHamburger-CdGd6NxF.js";import"./ChevronUp-BN3PlSJL.js";import"./AccountSelector-DIHykwiH.js";import"./Switch-e_x4d85n.js";import"./AccountMenu-CDE1Hmri.js";import"./GlobalMenu-CqEv-iAW.js";import"./Checkmark-BAET6CfA.js";import"./ArrowUndo-tfdS1b9z.js";import"./Globe-DGUYFJIO.js";import"./BreadcrumbsLink-8voOgLGc.js";import"./ArrowRight-qKS9gwQK.js";import"./Footer-1oZ22Zbm.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
