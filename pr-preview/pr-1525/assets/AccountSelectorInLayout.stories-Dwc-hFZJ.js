var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a8 as t,ab as A,x as y}from"./iframe-CKI-OX2s.js";import{u as j,g as z}from"./accountDataFetchers-BkB0t5A4.js";import{a as C}from"./inboxMenu-B42tYg6J.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-DaZ38WvW.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-Wv8nhEcY.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-D458STpg.js";import{u as U}from"./useLayout-9pPQx_Fh.js";import{a as b}from"./useLocale-fKmBzPlV.js";import{F as E}from"./Flex-BiYkMix8.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-BeECfYmu.js";import"./name-Dr5DH52l.js";import"./HeartFill-Bw0x0Zn1.js";import"./Heart-CvsNClum.js";import"./InboxFill-CtaSjt54.js";import"./Plus-_j5cjys7.js";import"./PersonCircle-BzrkS53C.js";import"./Bookmark-DnfKaKhf.js";import"./Archive-CuSCxJrm.js";import"./Trash-D6vXwPhU.js";import"./InformationSquare-aCo3-Nmq.js";import"./localeSwitcher-C_Pwpdo0.js";import"./MenuGrid-B7q8iq9l.js";import"./MagnifyingGlass-CtIKN9j2.js";import"./Buildings2-CLc2pPlf.js";import"./Bell-BcJcj0wC.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-DysbGyTI.js";import"./CookieBanner-ChLdpPi0.js";import"./Heading-V6MiKGZq.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./Typography-DRzNNwHe.js";import"./Link-DefRQXwg.js";import"./Banner-CEaPYakR.js";import"./GlobalHeader-D4Tdh_Pp.js";import"./GlobalAccountButton-DDXfO9D4.js";import"./Avatar-BqTjEelF.js";import"./ChevronDown-_d1l42R-.js";import"./Enter-8tGvro5v.js";import"./GlobalMenuButton-BNmTrHDl.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-S9ZpIF9R.js";import"./Badge-DbM_nK8I.js";import"./Tooltip-D1UOAZhd.js";import"./ChevronUp-CC7IMpU8.js";import"./Dropdown-BiLHAYPa.js";import"./AccountSelector-B2BdEyRj.js";import"./SearchField-BFppGNn9.js";import"./MenuListItem-BX06yNfe.js";import"./MenuListDivider-Dd6lPlvj.js";import"./MenuItem-DPcZrOXB.js";import"./CheckboxUncheckedIcon-KnZ8oly4.js";import"./RadioUncheckedIcon-CN500Swl.js";import"./ItemMedia-Al-3C92r.js";import"./AvatarGroup-BVfQcsJT.js";import"./ItemLabel-ByTDXDYP.js";import"./ItemControls-DEFzT1Hd.js";import"./ChevronRight-DVH7aVaa.js";import"./FieldBase-DyV6g92Z.js";import"./Field-CAtpJ6Dd.js";import"./Label-BjuzHmaO.js";import"./Input-DHbXH0x7.js";import"./useMenu-C910i1Kj.js";import"./Switch-ChdrClKn.js";import"./AccountMenu-DrcPpo1x.js";import"./GlobalMenu-Demz_QQr.js";import"./Checkmark-2_tF6AYj.js";import"./ArrowUndo-CS8vJmjb.js";import"./Globe-MC1q8nIH.js";import"./BreadcrumbsLink-8QR3yaO4.js";import"./ArrowRight-DxQ14R5E.js";import"./Footer-CC48Q_iL.js";import"./useAccountMenu-myUi6Rcn.js";const io={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
selector behaves alongside the header, sidebar and global menu. The same
cases are available as standalone-component stories under Layout/AccountSelector.`}}},args:{theme:"subtle",skipLink:_,header:I,footer:M,sidebar:{menu:C},children:t.jsxs(E,{align:"center",justify:"center",style:{border:"1px dashed",width:"100%",height:"100%",gap:5},children:["Content",t.jsx("a",{href:"https://altinn.no",children:"with a focusable item"})]}),color:"company",accountSelectionAsMain:void 0},argTypes:{color:{control:"select",options:["company","neutral","person"]},accountSelectionAsMain:{control:"select",options:[!0,!1,void 0]}}},p=o(({args:e,parties:s})=>{const a=U(e),m=b({accountId:"diaspora"}),g=R(s);return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...a,header:{...a.header,accountSelector:g,globalMenu:m},children:e.children})})},"AccountSelectorDemo"),n=o(e=>{const s=U(e),a=b({accountId:"diaspora"}),[m,g]=A.useState([]),[D,v]=A.useState(!1),[L,x]=A.useState(f),T=z(),F=j({partyListDTO:T,favoriteAccountUuids:m,onToggleFavorite:o(r=>{g(h=>h.includes(r)?h.filter(P=>P!==r):[...h,r])},"onToggleFavorite"),selfAccountUuid:f,currentAccountUuid:L,onSelectAccount:o(r=>{x(r)},"onSelectAccount"),languageCode:"nb",isLoading:!1,showDeletedUnits:D,onShowDeletedUnitsChange:o(r=>{v(r)},"onShowDeletedUnitsChange")});return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...s,header:{...s.header,accountSelector:F,globalMenu:a},children:e.children})})},"UsingUseAccountHook"),c=o(e=>t.jsx(p,{args:e,parties:l(3)}),"ThreeAccounts"),i=o(e=>t.jsx(p,{args:e,parties:l(4,1)}),"FourAccountsOneDeleted"),u=o(e=>t.jsx(p,{args:e,parties:l(6,3)}),"SixAccountsThreeDeleted"),d=o(e=>t.jsx(p,{args:e,parties:l(10)}),"TenAccountsNoneDeleted"),uo=["UsingUseAccountHook","ThreeAccounts","FourAccountsOneDeleted","SixAccountsThreeDeleted","TenAccountsNoneDeleted"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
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
