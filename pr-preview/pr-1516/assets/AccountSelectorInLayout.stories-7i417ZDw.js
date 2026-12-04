var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-D8hOO0dM.js";import{u as j,g as z}from"./accountDataFetchers-OcNt5Dyv.js";import{a as C}from"./inboxMenu-C4AerQG2.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-CJhIv85p.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-CzuRVry-.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-eTS7zfKd.js";import{u as U}from"./useLayout-Cn7b1VD0.js";import{a as D}from"./useLocale-7PD4Bcz1.js";import{F as E}from"./Flex-BCXfFWh6.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-CJU8wvIA.js";import"./name-Dr5DH52l.js";import"./HeartFill-BgxkwpOc.js";import"./InboxFill-ByHPrjoX.js";import"./Plus-B1XYmlzR.js";import"./PersonCircle-D8SWMuSA.js";import"./Bookmark-DEtb4wx6.js";import"./Archive-Bvlu4uMJ.js";import"./Trash-qRu4gja3.js";import"./InformationSquare-Vg6ogPBb.js";import"./globalMenu-Bs2du4PF.js";import"./Buildings2-B1OQXEkp.js";import"./MenuGrid-BMbTAnW4.js";import"./MagnifyingGlass-CXQasNT1.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-DG_RhjGN.js";import"./CookieBanner-IfWoFlA3.js";import"./Heading-DSlenZS3.js";import"./useHighlightedText-CvJWWShj.js";import"./Typography-ShrJiowu.js";import"./Link-Cgst0iSC.js";import"./Banner-BNLSsCAL.js";import"./GlobalHeader-CSl4infR.js";import"./GlobalAccountButton-o7yxPtqW.js";import"./Avatar-288Ghe-k.js";import"./ChevronDown-nz_79_j9.js";import"./Enter-YbmaYad1.js";import"./GlobalMenuButton-C31xG8Og.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-jTyNhzEv.js";import"./Badge-C4UlujNp.js";import"./Tooltip-BqpqMCAr.js";import"./ChevronUp-BBawrnfq.js";import"./Dropdown-BlGL5mdE.js";import"./AccountSelector-DmPoYIHR.js";import"./SearchField-DnHWSxYO.js";import"./MenuListItem-Ce6ckdSA.js";import"./MenuListDivider-Czcr1oCp.js";import"./MenuItem-DT_tHNSg.js";import"./CheckboxUncheckedIcon-BE1FUHGX.js";import"./RadioUncheckedIcon-CllgaUm1.js";import"./ItemMedia-B2vHy052.js";import"./AvatarGroup-BNEz0P1g.js";import"./ItemLabel-DTeXh9_m.js";import"./ItemControls-CnysG8hR.js";import"./ChevronRight-CDKpWj79.js";import"./FieldBase--bai6zx2.js";import"./Field-B2dg-tvG.js";import"./Label-_S0zVM2n.js";import"./Input-o-jMmMi3.js";import"./useMenu-L_7W9HDC.js";import"./Switch-D--OGg27.js";import"./AccountMenu-B2l9Du3r.js";import"./GlobalMenu-he1OUk_n.js";import"./Checkmark-CsWUz8Sk.js";import"./ArrowUndo-BCcLBmbm.js";import"./Globe-BPRAcKbn.js";import"./BreadcrumbsLink-CU0UUY6R.js";import"./ArrowRight-CS30Fzwf.js";import"./Footer-BEUDkAZP.js";import"./useAccountMenu-BrTSQuKj.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
