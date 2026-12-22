var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-CPORVPK8.js";import{u as c}from"./useActivityLogToolbar-BKrkAIPq.js";import{M as v,b as f,a as A}from"./ModalBody-Bgvm6HvE.js";import{A as d}from"./ActivityLogItem-m7xl3l4k.js";import{T as x}from"./Toolbar-CCCXtgVH.js";import{S as M}from"./Section-BAGs8RBS.js";import{u as j}from"./useProfile-WYt7gy4b.js";import{L as h}from"./Layout-CftlcqUD.js";import{P as C}from"./PageBase-4u5jdGX6.js";import{H as k}from"./Heading-BaVk7fgW.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./Flex-DNtsvorA.js";import"./TimelineSegment-pL-kHw_K.js";import"./TimelineBase-BQwD1PzG.js";import"./TimelineIcon-B0h5ri-D.js";import"./CircleFill-CnJ1xlzY.js";import"./Byline-Ci9_gwOc.js";import"./Typography-Br8UBFzc.js";import"./useHighlightedText-DZMnP7Ga.js";import"./Timeline-tW8_7LsM.js";import"./TimelineActivity-DQOmQ60m.js";import"./commonTexts-BUARaScG.js";import"./useIsDesktop-CMDeFUCI.js";import"./useDropdownMenuController-C8jVEN-m.js";import"./Dropdown-DjL3XHdx.js";import"./SearchField-BJ1FRK4R.js";import"./MagnifyingGlass-DYrOsvRO.js";import"./MenuListItem-CCxAdjBk.js";import"./MenuListDivider-HYp2ZsUB.js";import"./MenuItem-xZUqruUB.js";import"./CheckboxUncheckedIcon-CAfYvaqf.js";import"./RadioUncheckedIcon-VQ154gOV.js";import"./ItemMedia-QEOLLv-5.js";import"./ItemLabel-Bt-oP6Lw.js";import"./ItemControls-B_hKk4pk.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./ChevronRight-B3aTFaX6.js";import"./FieldBase-BTuCbr1j.js";import"./Field-BNuI9Ygy.js";import"./Label-CbefJ57X.js";import"./Input-TVY7jdwj.js";import"./useMenu-ClkFUWOv.js";import"./InformationSquare-wr03nNe7.js";import"./Plus-C7xCcN6D.js";import"./ButtonGroup-B6VmL4b1.js";import"./ButtonGroupDivider-C0YaEVLG.js";import"./ChevronUpDown-66spc53G.js";import"./ToolbarMenu-BY4Hppvq.js";import"./ToolbarSearch-CnAavUtn.js";import"./useProfileLayout-Bt8qx85N.js";import"./Heart-5BA35BHV.js";import"./Bell-DRV3Dvb9.js";import"./Bookmark-BW1hKknd.js";import"./ClockDashed-DgDBL9oJ.js";import"./localeSwitcher-DRMGqRF0.js";import"./InboxFill-CsSy5gDm.js";import"./PersonCircle-BWG58qie.js";import"./MenuGrid-DnzRra0M.js";import"./Buildings2-2MjPB9GA.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CNBbeuRx.js";import"./Trash-BLT6MnZP.js";import"./useLayout-D1U7UymT.js";import"./useLocale-e4viW1Zl.js";import"./useAccountMenu-DO_BC2Jm.js";import"./HeartFill-BoY9R5fA.js";import"./header-DT7vTRhT.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-srzH28jC.js";import"./CookieBanner-BblUCVwl.js";import"./Link-Ch00TbwZ.js";import"./Banner-jNL5PeJq.js";import"./GlobalHeader-DfVGoa9X.js";import"./GlobalAccountButton-BcTM-cNk.js";import"./ChevronDown-Dmo-TVIB.js";import"./Enter-HHyDzvX7.js";import"./GlobalMenuButton-BTt5qiwg.js";import"./MenuHamburger-BzVKTcOf.js";import"./ChevronUp-BZhjovCI.js";import"./AccountSelector-CZsg5ArE.js";import"./Switch-D7QECCrZ.js";import"./AccountMenu-Br4uLvqU.js";import"./GlobalMenu-B1GXEvuU.js";import"./Checkmark-e9igUTJy.js";import"./ArrowUndo-D8SJ2HIv.js";import"./Globe-Dy2D5JpD.js";import"./BreadcrumbsLink-CtZ3u4w0.js";import"./ArrowRight-xj10A-PX.js";import"./Footer-CPzxy9t8.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useActivityLog();
  return <ActivityLog items={items} />;
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  const {
    toolbar,
    items
  } = useActivityLog();
  return <Section spacing={6}>
      <Toolbar {...toolbar} />
      <ActivityLog items={items} />
    </Section>;
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
}`,...a.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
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
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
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
}`,...p.parameters?.docs?.source}}};export{m as ActivityLogModal,p as ActivityLogModalAdvanced,r as Controlled,n as Default,a as ProfileActivityLog,yt as __namedExportsOrder,ut as default};
