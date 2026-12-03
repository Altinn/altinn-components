var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-eMdO7q2L.js";import{u as c}from"./useActivityLogToolbar-UNAwW2tO.js";import{M as v,b as x,a as f}from"./ModalBody-swxdqW55.js";import{A as d}from"./ActivityLogItem-DaqzQxQE.js";import{T as A}from"./Toolbar-CXCgiGxR.js";import{S as M}from"./Section-CfBij336.js";import{u as L}from"./useProfile-B4pJH1DP.js";import{L as C}from"./Layout-BCcOkIvD.js";import{P as B}from"./PageBase-DyZDRHTd.js";import{H as h}from"./Heading-Bu7o2VlL.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-D6HtZi8H.js";import"./AvatarGroup-5HOYHqNp.js";import"./Flex-DiW2Rk-J.js";import"./TimelineSegment-kqmywzCj.js";import"./TimelineBase-D6OkxOTV.js";import"./TimelineIcon-1A5cBmAg.js";import"./CircleFill-R54fORBD.js";import"./Byline-BF0r70Nu.js";import"./Typography-C9CurScP.js";import"./useHighlightedText-CIfMeX9m.js";import"./Timeline-Vjob0ySS.js";import"./TimelineActivity-Dn78hiYE.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-BvriUmkM.js";import"./useIsDesktop-zi8XLe0W.js";import"./Dropdown-BjhIhgjC.js";import"./SearchField-BLG2NwWf.js";import"./MagnifyingGlass-HOuuZ2Z1.js";import"./MenuListItem-D--s4h_0.js";import"./MenuListDivider-xophM9cF.js";import"./MenuItem-Cm9NGspS.js";import"./CheckboxUncheckedIcon-CRtI9506.js";import"./RadioUncheckedIcon-SsQdVO-6.js";import"./ItemMedia-C23VFEjv.js";import"./ItemLabel-DtyS_GKD.js";import"./ItemControls-C0oIYWLn.js";import"./Badge-ClBwjEw0.js";import"./Tooltip-DeACC6ol.js";import"./ChevronRight-wA4vwMx2.js";import"./FieldBase-HnVNMsq6.js";import"./Field-DtnnkD_f.js";import"./Label-CnoGwfxQ.js";import"./Input-D8EkDnlX.js";import"./useMenu-CmPGgMWR.js";import"./InformationSquare-zzP_G_u6.js";import"./Plus-DimAiPNs.js";import"./ButtonGroup-DpLsyjUl.js";import"./ButtonGroupDivider-C2En8aTs.js";import"./ChevronUpDown-B7lq2kMX.js";import"./ToolbarMenu-BhZtwnDs.js";import"./ToolbarSearch-CFu03joA.js";import"./useProfileLayout-NrXjcEnw.js";import"./HeartFill-zVx5wt6d.js";import"./Bell-CdAPsTWz.js";import"./Bookmark-C4CVhDgn.js";import"./ClockDashed-BvjkDeRk.js";import"./globalMenu-_dBt5eDL.js";import"./PersonCircle-DSThO8uu.js";import"./Buildings2-Cg8egr7P.js";import"./InboxFill-BbdkpWq9.js";import"./MenuGrid-CEd9wloy.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BtBIT2mt.js";import"./Trash-DfzUjzGi.js";import"./useLayout-DNxHuP-i.js";import"./useLocale-7vkKl2iq.js";import"./useAccountMenu-CADYSOCE.js";import"./header-B91U41ek.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-CjJN_DYr.js";import"./CookieBanner-CfCbQifr.js";import"./Link-DKlO7-hY.js";import"./Banner-CkFvBKGI.js";import"./GlobalHeader-BCxO5bsg.js";import"./GlobalAccountButton-BKaDjRxZ.js";import"./ChevronDown-DP6F-MJe.js";import"./Enter-C2hVchpr.js";import"./GlobalMenuButton-sY1mgJoA.js";import"./MenuHamburger-CLh0pJP7.js";import"./ChevronUp-CuF6LBLj.js";import"./AccountSelector-DtY6eeOC.js";import"./Switch-DuPOFtyA.js";import"./AccountMenu-BEN1DWSp.js";import"./GlobalMenu-D-IV3DMi.js";import"./Checkmark-DBoysEhH.js";import"./ArrowUndo-DD93iX0S.js";import"./Globe-DzDqnuJb.js";import"./BreadcrumbsLink-CB0QJwWJ.js";import"./ArrowRight-BLqJ-RXe.js";import"./Footer-BSjYD0e0.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
