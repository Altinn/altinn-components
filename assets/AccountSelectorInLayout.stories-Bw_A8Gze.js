var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-X8MDJgdP.js";import{u as j,g as z}from"./accountDataFetchers-h8jHAq9j.js";import{a as C}from"./inboxMenu-BQsYInKG.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-ClY6rV0k.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-DP8xyLb-.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-BEgXiZc0.js";import{u as U}from"./useLayout-CsWEY_BI.js";import{a as D}from"./useLocale-CeeR-Eh_.js";import{F as E}from"./Flex-Bww53x6J.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-CRxMKBLx.js";import"./name-Dr5DH52l.js";import"./HeartFill-C7urhEIw.js";import"./InboxFill-DcxUAQ0d.js";import"./Plus-D_HGlOaV.js";import"./PersonCircle-CgCDluV6.js";import"./Bookmark-Co9h4qKz.js";import"./Archive-YWnxExvq.js";import"./Trash-C1HN6RyX.js";import"./InformationSquare-KpKeSCGM.js";import"./globalMenu-B8J258wO.js";import"./Buildings2-jQz8d2Uo.js";import"./MenuGrid-Cy20iIRw.js";import"./MagnifyingGlass-xvd-AQNI.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-N8CknssC.js";import"./CookieBanner-BC3gwr1H.js";import"./Heading-Di-_S6CK.js";import"./useHighlightedText-CChPacHo.js";import"./Typography-XJ-i_00H.js";import"./Link-BPAX0wit.js";import"./Banner-BxMCh1zc.js";import"./GlobalHeader-6PRMa9Ew.js";import"./GlobalAccountButton-DDzBqNKm.js";import"./Avatar-D8mJ0EyW.js";import"./ChevronDown-CsyhxCi3.js";import"./Enter-tga-MyJ9.js";import"./GlobalMenuButton-D3jSPrfE.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-C8ov4Kpj.js";import"./Badge-DH3uT9NW.js";import"./Tooltip-RwQQBcDL.js";import"./ChevronUp-zXQwZ-zb.js";import"./Dropdown-BHqPDNxw.js";import"./AccountSelector-DhfkIQXd.js";import"./SearchField-BvV1HwPB.js";import"./MenuListItem-DjRGTmX5.js";import"./MenuListDivider-Bd4kG9gQ.js";import"./MenuItem-CpwZhRtM.js";import"./CheckboxUncheckedIcon-C2jsqPDQ.js";import"./RadioUncheckedIcon-vrROYxiL.js";import"./ItemMedia-B3s9dgYi.js";import"./AvatarGroup-AO7ZTHMV.js";import"./ItemLabel-BtkCvDaY.js";import"./ItemControls-OvPNRcoe.js";import"./ChevronRight-CUG81kIm.js";import"./FieldBase-BRs6UoTy.js";import"./Field-D-aeTecj.js";import"./Label-CukGX9Ts.js";import"./Input-Dhj8An05.js";import"./useMenu-dFakA9Bt.js";import"./Switch-6PYFMwNV.js";import"./AccountMenu-ENtg6f_x.js";import"./GlobalMenu-qEB43_VQ.js";import"./Checkmark-ZA8bhFUm.js";import"./ArrowUndo-BU448E0y.js";import"./Globe-FGLOKWSB.js";import"./BreadcrumbsLink-DVqLCNZR.js";import"./ArrowRight-B87reNW9.js";import"./Footer-DhQ4RauD.js";import"./useAccountMenu-BqDNkXOn.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
