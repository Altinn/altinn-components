var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-BhAxpwwN.js";import{u as j,g as z}from"./accountDataFetchers-Co8wz0x6.js";import{a as C}from"./inboxMenu-CthO5GE5.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-DEU9ZM5l.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-uu51vwgF.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-Rqblmz2m.js";import{u as U}from"./useLayout-C9NfxyQQ.js";import{a as D}from"./useLocale-CSBgNC9g.js";import{F as E}from"./Flex-ygVVEuiF.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-D1tvvB2c.js";import"./name-Dr5DH52l.js";import"./HeartFill-CmTLVZga.js";import"./InboxFill-BbDn4x5X.js";import"./Plus-CaNnYrpo.js";import"./PersonCircle-DdGcP8ae.js";import"./Bookmark-D5JwWs5U.js";import"./Archive-D2ztmKNi.js";import"./Trash-uzN9XgeS.js";import"./InformationSquare-BSi_Tl5E.js";import"./globalMenu-DYCFH3ks.js";import"./Buildings2-G22MCKPS.js";import"./MenuGrid-CnZY2qFe.js";import"./MagnifyingGlass-Cm583tfe.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-DZEDkh-v.js";import"./CookieBanner-CGKE61en.js";import"./Heading-DBYMcYob.js";import"./useHighlightedText-xGC5TId5.js";import"./Typography-Dxw402H9.js";import"./Link-B7XLgrDN.js";import"./Banner-CU5XQCO2.js";import"./GlobalHeader-BH4ku91k.js";import"./GlobalAccountButton-B9KzloWf.js";import"./Avatar-D1tediEs.js";import"./ChevronDown-B6bH2viv.js";import"./Enter-5lzaMMuX.js";import"./GlobalMenuButton-B6cjfyOM.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger--RXqtayy.js";import"./Badge-fCjihXpC.js";import"./Tooltip-DrQTouNH.js";import"./ChevronUp-DFsfhgtd.js";import"./Dropdown-lhnDSgFn.js";import"./AccountSelector-_CPJuK0O.js";import"./SearchField-DJvIzKXl.js";import"./MenuListItem-DtlGHvbM.js";import"./MenuListDivider-1oY0_8YY.js";import"./MenuItem-BS4adxBC.js";import"./CheckboxUncheckedIcon-Bg1jMx-3.js";import"./RadioUncheckedIcon-D1LxSpMT.js";import"./ItemMedia-CKxaYzQI.js";import"./AvatarGroup-zgDfX9Aa.js";import"./ItemLabel-BsdUlbvs.js";import"./ItemControls-BgBj9WEp.js";import"./ChevronRight-BvjCdpjH.js";import"./FieldBase-Ce54exsC.js";import"./Field-NTx34InA.js";import"./Label-EZYoT7Nx.js";import"./Input-DTP9R3Ef.js";import"./useMenu-RlBuyGAx.js";import"./Switch-BOt6kIuz.js";import"./AccountMenu-B64haJsa.js";import"./GlobalMenu-ByN3OtKT.js";import"./Checkmark--tiVqM0D.js";import"./ArrowUndo-kkHfDyOp.js";import"./Globe-B_jhAkqY.js";import"./BreadcrumbsLink-B0tHUWg4.js";import"./ArrowRight-Bg-cwEzP.js";import"./Footer-CpXVQe-E.js";import"./useAccountMenu-BL_lTCHa.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
