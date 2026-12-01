var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-CiHmYoI-.js";import{u as c}from"./useActivityLogToolbar-BaW_fdLr.js";import{M as v,b as x,a as f}from"./ModalBody-Blse19Vz.js";import{A as d}from"./ActivityLogItem-BbQ_5IUv.js";import{T as A}from"./Toolbar-Dq0HjWfy.js";import{S as M}from"./Section-CEvb4eO7.js";import{u as L}from"./useProfile-CN_E7MjK.js";import{L as C}from"./Layout-B4zoDm8O.js";import{P as B}from"./PageBase-Cmw33wyj.js";import{H as h}from"./Heading-DYRub36O.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-KhiG13CX.js";import"./AvatarGroup-eSCLu2zl.js";import"./Flex-VrON0342.js";import"./TimelineSegment-BdBgJf2q.js";import"./TimelineBase-BeYBZsIR.js";import"./TimelineIcon-B3MrAWeG.js";import"./CircleFill-DZ0n1qjW.js";import"./Byline-BoBRvJvB.js";import"./Typography-BTKmjXku.js";import"./useHighlightedText-4vWhVa8Z.js";import"./Timeline-D4vTnl99.js";import"./TimelineActivity-DHNE7AX-.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-DRmd9yoi.js";import"./useIsDesktop-DiCeHgAh.js";import"./Dropdown-BBNDO683.js";import"./SearchField-D5KseqGS.js";import"./MagnifyingGlass-BesfE14W.js";import"./MenuListItem-Drx4gAY3.js";import"./MenuListDivider-m0rPi5NK.js";import"./MenuItem-CgY217iL.js";import"./CheckboxUncheckedIcon-Mgn6vUqB.js";import"./RadioUncheckedIcon-BapdU1av.js";import"./ItemMedia-DtCvslV5.js";import"./ItemLabel-B19BTGbE.js";import"./ItemControls-CNQf8Qi2.js";import"./Badge-CQtLM7vh.js";import"./Tooltip-DNmEeJbJ.js";import"./ChevronRight-DWDNQwlq.js";import"./FieldBase-CWeY4oDD.js";import"./Field-CQjlT9YQ.js";import"./Label-MUaBUHka.js";import"./Input-D0xCS8Lu.js";import"./useMenu-Bra1UXap.js";import"./InformationSquare-CiPvDF31.js";import"./Plus-B_wFutY8.js";import"./ButtonGroup-CT74ibgk.js";import"./ButtonGroupDivider-a0D3oaVo.js";import"./ChevronUpDown-DN8GXwuS.js";import"./ToolbarMenu-B8MpF3sU.js";import"./ToolbarSearch-DaS3ImZB.js";import"./useProfileLayout-BR16tgE5.js";import"./HeartFill-dPXHsqc7.js";import"./Bell-BI8Mm_c-.js";import"./Bookmark-DXAwOHcL.js";import"./ClockDashed-nb4w3gtg.js";import"./globalMenu-BYf7ZpYT.js";import"./PersonCircle-BvbhLl9h.js";import"./Buildings2-TyPGIL2G.js";import"./InboxFill-DTYK73uR.js";import"./MenuGrid-BwawOI3R.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BadLDZhV.js";import"./Trash-CCKdibWw.js";import"./useLayout-1DWHJc0A.js";import"./useLocale-BkdnhSm6.js";import"./useAccountMenu-DVmFypZT.js";import"./header-CWu26OsD.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-B3zn5lzK.js";import"./CookieBanner--I6dy73W.js";import"./Link-DXYHeJDI.js";import"./Banner-CeQcxUFh.js";import"./GlobalHeader-DDX_g_3Y.js";import"./GlobalAccountButton-n2sHxL7j.js";import"./ChevronDown-GMPSc6id.js";import"./Enter-DfEnkU24.js";import"./GlobalMenuButton-D9nhN-ES.js";import"./MenuHamburger-DkManzmv.js";import"./ChevronUp-Bx6SDRh9.js";import"./AccountSelector-BAJmHmcq.js";import"./Switch-D9UpTGa3.js";import"./AccountMenu-DR7Lg18j.js";import"./GlobalMenu-DdsDXu74.js";import"./Checkmark-BlY3Gpw6.js";import"./ArrowUndo-0gT9DLjg.js";import"./Globe-usik3iep.js";import"./BreadcrumbsLink-CB9g26WF.js";import"./ArrowRight-CBWkGvdX.js";import"./Footer-Bbua07d-.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
