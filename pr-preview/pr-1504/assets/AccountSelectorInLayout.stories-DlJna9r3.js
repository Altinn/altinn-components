var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-eMdO7q2L.js";import{u as j,g as z}from"./accountDataFetchers-CNjS3Fvv.js";import{a as C}from"./inboxMenu-BLRETA8y.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-B91U41ek.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-BCcOkIvD.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-BefcKMn7.js";import{u as U}from"./useLayout-DNxHuP-i.js";import{a as D}from"./useLocale-7vkKl2iq.js";import{F as E}from"./Flex-DiW2Rk-J.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-zi8XLe0W.js";import"./name-Dr5DH52l.js";import"./HeartFill-zVx5wt6d.js";import"./InboxFill-BbdkpWq9.js";import"./Plus-DimAiPNs.js";import"./PersonCircle-DSThO8uu.js";import"./Bookmark-C4CVhDgn.js";import"./Archive-BtBIT2mt.js";import"./Trash-DfzUjzGi.js";import"./InformationSquare-zzP_G_u6.js";import"./globalMenu-_dBt5eDL.js";import"./Buildings2-Cg8egr7P.js";import"./MenuGrid-CEd9wloy.js";import"./MagnifyingGlass-HOuuZ2Z1.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-CjJN_DYr.js";import"./CookieBanner-CfCbQifr.js";import"./Heading-Bu7o2VlL.js";import"./useHighlightedText-CIfMeX9m.js";import"./Typography-C9CurScP.js";import"./Link-DKlO7-hY.js";import"./Banner-CkFvBKGI.js";import"./GlobalHeader-BCxO5bsg.js";import"./GlobalAccountButton-BKaDjRxZ.js";import"./Avatar-D6HtZi8H.js";import"./ChevronDown-DP6F-MJe.js";import"./Enter-C2hVchpr.js";import"./GlobalMenuButton-sY1mgJoA.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-CLh0pJP7.js";import"./Badge-ClBwjEw0.js";import"./Tooltip-DeACC6ol.js";import"./ChevronUp-CuF6LBLj.js";import"./Dropdown-BjhIhgjC.js";import"./AccountSelector-DtY6eeOC.js";import"./SearchField-BLG2NwWf.js";import"./MenuListItem-D--s4h_0.js";import"./MenuListDivider-xophM9cF.js";import"./MenuItem-Cm9NGspS.js";import"./CheckboxUncheckedIcon-CRtI9506.js";import"./RadioUncheckedIcon-SsQdVO-6.js";import"./ItemMedia-C23VFEjv.js";import"./AvatarGroup-5HOYHqNp.js";import"./ItemLabel-DtyS_GKD.js";import"./ItemControls-C0oIYWLn.js";import"./ChevronRight-wA4vwMx2.js";import"./FieldBase-HnVNMsq6.js";import"./Field-DtnnkD_f.js";import"./Label-CnoGwfxQ.js";import"./Input-D8EkDnlX.js";import"./useMenu-CmPGgMWR.js";import"./Switch-DuPOFtyA.js";import"./AccountMenu-BEN1DWSp.js";import"./GlobalMenu-D-IV3DMi.js";import"./Checkmark-DBoysEhH.js";import"./ArrowUndo-DD93iX0S.js";import"./Globe-DzDqnuJb.js";import"./BreadcrumbsLink-CB0QJwWJ.js";import"./ArrowRight-BLqJ-RXe.js";import"./Footer-BSjYD0e0.js";import"./useAccountMenu-CADYSOCE.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
selector behaves alongside the header, sidebar and global menu. The same
cases are available as standalone-component stories under Layout/AccountSelector.`}}},args:{theme:"subtle",skipLink:_,header:I,footer:M,sidebar:{menu:C},children:t.jsxs(E,{align:"center",justify:"center",style:{border:"1px dashed",width:"100%",height:"100%",gap:5},children:["Content",t.jsx("a",{href:"https://altinn.no",children:"with a focusable item"})]}),color:"company",accountSelectionAsMain:void 0},argTypes:{color:{control:"select",options:["company","neutral","person"]},accountSelectionAsMain:{control:"select",options:[!0,!1,void 0]}}},p=o(({args:e,parties:s})=>{const a=U(e),m=D({accountId:"diaspora"}),g=R(s);return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...a,header:{...a.header,accountSelector:g,globalMenu:m},children:e.children})})},"AccountSelectorDemo"),n=o(e=>{const s=U(e),a=D({accountId:"diaspora"}),[m,g]=A.useState([]),[b,v]=A.useState(!1),[L,x]=A.useState(f),T=z(),F=j({partyListDTO:T,favoriteAccountUuids:m,onToggleFavorite:o(r=>{g(h=>h.includes(r)?h.filter(P=>P!==r):[...h,r])},"onToggleFavorite"),selfAccountUuid:f,currentAccountUuid:L,onSelectAccount:o(r=>{x(r)},"onSelectAccount"),languageCode:"nb",isLoading:!1,showDeletedUnits:b,onShowDeletedUnitsChange:o(r=>{v(r)},"onShowDeletedUnitsChange")});return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...s,header:{...s.header,accountSelector:F,globalMenu:a},children:e.children})})},"UsingUseAccountHook"),c=o(e=>t.jsx(p,{args:e,parties:l(3)}),"ThreeAccounts"),i=o(e=>t.jsx(p,{args:e,parties:l(4,1)}),"FourAccountsOneDeleted"),u=o(e=>t.jsx(p,{args:e,parties:l(6,3)}),"SixAccountsThreeDeleted"),d=o(e=>t.jsx(p,{args:e,parties:l(10)}),"TenAccountsNoneDeleted"),co=["UsingUseAccountHook","ThreeAccounts","FourAccountsOneDeleted","SixAccountsThreeDeleted","TenAccountsNoneDeleted"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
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
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(3)} />",...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(4, 1)} />",...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(6, 3)} />",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(10)} />",...d.parameters?.docs?.source}}};export{i as FourAccountsOneDeleted,u as SixAccountsThreeDeleted,d as TenAccountsNoneDeleted,c as ThreeAccounts,n as UsingUseAccountHook,co as __namedExportsOrder,no as default};
