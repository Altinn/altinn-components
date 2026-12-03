var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-DzRRTq0i.js";import{u as c}from"./useActivityLogToolbar-Dnc5x-Xb.js";import{M as v,b as x,a as f}from"./ModalBody-CmfzEaCb.js";import{A as d}from"./ActivityLogItem-CkgQEFty.js";import{T as A}from"./Toolbar-C-65Uacf.js";import{S as M}from"./Section-Qh6yW97k.js";import{u as L}from"./useProfile-DTjN9woe.js";import{L as C}from"./Layout-BFylPxyK.js";import{P as B}from"./PageBase-Bptb1qk2.js";import{H as h}from"./Heading-CnKTsUG7.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DvrbrSX0.js";import"./AvatarGroup-Da3UbA-i.js";import"./Flex-0KEHBv7Z.js";import"./TimelineSegment-BhJI9CY3.js";import"./TimelineBase-C9xLLY18.js";import"./TimelineIcon-BoNU-Spu.js";import"./CircleFill-Ct7zOrze.js";import"./Byline-bg_0jZEc.js";import"./Typography-CDdn8VOR.js";import"./useHighlightedText-DWXfA_ot.js";import"./Timeline-BMEH3wpo.js";import"./TimelineActivity-c7SSrubX.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-DAWHirXj.js";import"./useIsDesktop-D0yjZsp-.js";import"./Dropdown-D968cQK6.js";import"./SearchField-BFUTDN7C.js";import"./MagnifyingGlass-DzfWzwD_.js";import"./MenuListItem-DCS17uRl.js";import"./MenuListDivider-C03NurjE.js";import"./MenuItem-C0ZXE34J.js";import"./CheckboxUncheckedIcon-CvGajXRg.js";import"./RadioUncheckedIcon-pHve9LQE.js";import"./ItemMedia-D-Ez0dkl.js";import"./ItemLabel-B2DrF1f7.js";import"./ItemControls-L3k0D3do.js";import"./Badge-ByPdKZ3x.js";import"./Tooltip-BJhisGML.js";import"./ChevronRight-CzGiPgEL.js";import"./FieldBase-CYkUBVNX.js";import"./Field-ZxVr-1uU.js";import"./Label-BNSJaNna.js";import"./Input-BfReZFE_.js";import"./useMenu-IUSfmWsi.js";import"./InformationSquare-5cBnm05k.js";import"./Plus-QQfzyRt3.js";import"./ButtonGroup-B2tGH8wK.js";import"./ButtonGroupDivider-Vep9_JHF.js";import"./ChevronUpDown-DOQlJML3.js";import"./ToolbarMenu-D9ynZAfU.js";import"./ToolbarSearch-Dk9RPsck.js";import"./useProfileLayout-h6CD6Uvv.js";import"./HeartFill-NDDeES6Z.js";import"./Bell-BoF9v_Zx.js";import"./Bookmark-BjM8l2eG.js";import"./ClockDashed-osR3Kjwv.js";import"./globalMenu-C4z0B8rQ.js";import"./PersonCircle-zQlYPwtQ.js";import"./Buildings2-u8F5dS_f.js";import"./InboxFill-ChQq33g2.js";import"./MenuGrid-DV-v7Tqh.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CipZfudZ.js";import"./Trash-fDxeuac3.js";import"./useLayout-D3WPzl2f.js";import"./useLocale-B0vwtyfM.js";import"./useAccountMenu-DXs3B_Xi.js";import"./header-Bzg7TBmO.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-B4KJagAg.js";import"./CookieBanner-dVhiy5te.js";import"./Link-dBSHG3Ql.js";import"./Banner-BjIQ4_oQ.js";import"./GlobalHeader-G31oDtc5.js";import"./GlobalAccountButton-CzNiTlgv.js";import"./ChevronDown-DowTcaXd.js";import"./Enter-CcbMkxtW.js";import"./GlobalMenuButton-B_ze8i7p.js";import"./MenuHamburger-q12GAtxq.js";import"./ChevronUp-DT2Nktyt.js";import"./AccountSelector-BH23HDu3.js";import"./Switch-BnSf0hYo.js";import"./AccountMenu-v-_oz47z.js";import"./GlobalMenu-DCHT0DNE.js";import"./Checkmark-Dx6J8VQz.js";import"./ArrowUndo-B8eQSrcE.js";import"./Globe-1vRcjLUn.js";import"./BreadcrumbsLink-BACj8F__.js";import"./ArrowRight-CDBfilDm.js";import"./Footer-_fryrni7.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
