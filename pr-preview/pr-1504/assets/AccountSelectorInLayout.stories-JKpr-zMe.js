var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-CkqiMQsv.js";import{u as j,g as z}from"./accountDataFetchers-RR3jSeR4.js";import{a as C}from"./inboxMenu-JPoHYS5j.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-Cxd4UFbz.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-DEjN0tsD.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-DZp1Pafk.js";import{u as U}from"./useLayout-GkH43isU.js";import{a as D}from"./useLocale-CBttvocc.js";import{F as E}from"./Flex-BPUfJbvq.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-DVBb-A1H.js";import"./name-Dr5DH52l.js";import"./HeartFill-661mVyCj.js";import"./Heart-BapdbkTe.js";import"./InboxFill-Dw2Lg_Oh.js";import"./Plus-D6nFeqgP.js";import"./PersonCircle-YyxtOc6c.js";import"./Bookmark-DLgBM-O5.js";import"./Archive-DnqC9zVk.js";import"./Trash-IWdnEFiH.js";import"./InformationSquare-DQkLJ9QQ.js";import"./localeSwitcher-B8wvU9xC.js";import"./MenuGrid-Do_UXXV9.js";import"./MagnifyingGlass-Bshvr8IZ.js";import"./Buildings2-By0tVerA.js";import"./Bell-B5sYgFiE.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-BnZO355t.js";import"./CookieBanner-DMghVJwZ.js";import"./Heading-DwvmWq88.js";import"./useHighlightedText-CF_je7cw.js";import"./Typography-7epzFWZS.js";import"./Link-Co_4jYrf.js";import"./Banner-y2F4wG8n.js";import"./GlobalHeader-B0eEMjsv.js";import"./GlobalAccountButton-IenBl6sO.js";import"./Avatar-DvNIU9bp.js";import"./ChevronDown-do-xdBL7.js";import"./Enter-B-GUgg-G.js";import"./GlobalMenuButton-BAcRlvEz.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-BDxXyer8.js";import"./Badge-Dbv9xWpo.js";import"./Tooltip-DsuQluvn.js";import"./ChevronUp-DRst_cf3.js";import"./Dropdown-CsJi7u9B.js";import"./AccountSelector-CSFtD3oP.js";import"./SearchField-DSYMQU3Q.js";import"./MenuListItem-pQV393xO.js";import"./MenuListDivider-BUodrDDz.js";import"./MenuItem-CXsZ53oR.js";import"./CheckboxUncheckedIcon-CtmeitPf.js";import"./RadioUncheckedIcon-BI-IHeMh.js";import"./ItemMedia--1Jj_rai.js";import"./AvatarGroup-Bhb4_dqz.js";import"./ItemLabel-B4WFaZZx.js";import"./ItemControls-CAAVfzkF.js";import"./ChevronRight-Jp6UhnEM.js";import"./FieldBase-B7WAWfiy.js";import"./Field-jowCmO7C.js";import"./Label-CVdzzY85.js";import"./Input-DExISFx0.js";import"./useMenu-QWMPawDe.js";import"./Switch-gUVlQRk8.js";import"./AccountMenu-4VF0d2Hf.js";import"./GlobalMenu-CNFFEuyT.js";import"./Checkmark-DjmCXQij.js";import"./ArrowUndo-D4hEP4LQ.js";import"./Globe-CswUHMd6.js";import"./BreadcrumbsLink-CfS0prpz.js";import"./ArrowRight-BGRxLMYg.js";import"./Footer-DVojsCro.js";import"./useAccountMenu-BWRS6KnI.js";const io={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
selector behaves alongside the header, sidebar and global menu. The same
cases are available as standalone-component stories under Layout/AccountSelector.`}}},args:{theme:"subtle",skipLink:_,header:I,footer:M,sidebar:{menu:C},children:t.jsxs(E,{align:"center",justify:"center",style:{border:"1px dashed",width:"100%",height:"100%",gap:5},children:["Content",t.jsx("a",{href:"https://altinn.no",children:"with a focusable item"})]}),color:"company",accountSelectionAsMain:void 0},argTypes:{color:{control:"select",options:["company","neutral","person"]},accountSelectionAsMain:{control:"select",options:[!0,!1,void 0]}}},p=o(({args:e,parties:s})=>{const a=U(e),m=D({accountId:"diaspora"}),g=R(s);return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...a,header:{...a.header,accountSelector:g,globalMenu:m},children:e.children})})},"AccountSelectorDemo"),n=o(e=>{const s=U(e),a=D({accountId:"diaspora"}),[m,g]=A.useState([]),[b,v]=A.useState(!1),[L,x]=A.useState(f),T=z(),F=j({partyListDTO:T,favoriteAccountUuids:m,onToggleFavorite:o(r=>{g(h=>h.includes(r)?h.filter(P=>P!==r):[...h,r])},"onToggleFavorite"),selfAccountUuid:f,currentAccountUuid:L,onSelectAccount:o(r=>{x(r)},"onSelectAccount"),languageCode:"nb",isLoading:!1,showDeletedUnits:b,onShowDeletedUnitsChange:o(r=>{v(r)},"onShowDeletedUnitsChange")});return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...s,header:{...s.header,accountSelector:F,globalMenu:a},children:e.children})})},"UsingUseAccountHook"),c=o(e=>t.jsx(p,{args:e,parties:l(3)}),"ThreeAccounts"),i=o(e=>t.jsx(p,{args:e,parties:l(4,1)}),"FourAccountsOneDeleted"),u=o(e=>t.jsx(p,{args:e,parties:l(6,3)}),"SixAccountsThreeDeleted"),d=o(e=>t.jsx(p,{args:e,parties:l(10)}),"TenAccountsNoneDeleted"),uo=["UsingUseAccountHook","ThreeAccounts","FourAccountsOneDeleted","SixAccountsThreeDeleted","TenAccountsNoneDeleted"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });

  // Use the useAccountSelector hook to get account menu and loading state
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const [showDeletedAccounts, setShowDeletedAccounts] = useState(false); // Get actual value from user profile
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(SELF_PARTY_UUID);
  const authorizedParties = getAuthorizedPartiesData(); // Fetch your authorized parties data from external source
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids(prev => prev.includes(uuid) ? prev.filter(id => id !== uuid) : [...prev, uuid]);
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid: SELF_PARTY_UUID,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
    showDeletedUnits: showDeletedAccounts,
    onShowDeletedUnitsChange: (newValue: boolean) => {
      setShowDeletedAccounts(newValue);
    }
  });
  return <RootProvider languageCode="nb">
      <Layout {...args} {...layout} header={{
      ...layout.header,
      accountSelector: accountSelector,
      globalMenu: globalMenu
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(3)} />",...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(4, 1)} />",...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(6, 3)} />",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(10)} />",...d.parameters?.docs?.source}}};export{i as FourAccountsOneDeleted,u as SixAccountsThreeDeleted,d as TenAccountsNoneDeleted,c as ThreeAccounts,n as UsingUseAccountHook,uo as __namedExportsOrder,io as default};
