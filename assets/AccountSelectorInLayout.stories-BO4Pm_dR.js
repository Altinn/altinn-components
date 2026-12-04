var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-BzcUUwto.js";import{u as j,g as z}from"./accountDataFetchers-DnOxb3l3.js";import{a as C}from"./inboxMenu-BNWBlnNR.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-D6M27Rsx.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-DLaOt1k-.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-pXc7yNrV.js";import{u as U}from"./useLayout-Bs_T5gvW.js";import{a as D}from"./useLocale-DW5mFTtF.js";import{F as E}from"./Flex-Bs_vm4Hn.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-B9TMNZz0.js";import"./name-Dr5DH52l.js";import"./HeartFill-CB8h8HYp.js";import"./InboxFill-D9gXF8Ek.js";import"./Plus-_moDutbX.js";import"./PersonCircle-Xllvx8LN.js";import"./Bookmark-CG-Kwda9.js";import"./Archive-B9qnIp82.js";import"./Trash-BonSRoW6.js";import"./InformationSquare-BfcgpWfS.js";import"./globalMenu-Q1_qaUVP.js";import"./Buildings2-CDULn_Bb.js";import"./MenuGrid-Crk4G_LE.js";import"./MagnifyingGlass-C2GX0qeM.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-B53nXBGX.js";import"./CookieBanner-DECi8jzD.js";import"./Heading-CXyqxiQZ.js";import"./useHighlightedText-DwwRnJS3.js";import"./Typography-BM0wOCHE.js";import"./Link-BGKAfp9n.js";import"./Banner-B3TcTBFI.js";import"./GlobalHeader-D4dcD8vZ.js";import"./GlobalAccountButton-BH5EtS0Y.js";import"./Avatar-UHxEqLrY.js";import"./ChevronDown-Cet_AaC4.js";import"./Enter-lQoiSxNp.js";import"./GlobalMenuButton-Bl7SPHzk.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-DFnq3bLm.js";import"./Badge-Di-LCXde.js";import"./Tooltip-BwsxdHcQ.js";import"./ChevronUp-BoBTzbmv.js";import"./Dropdown-BS8fpJNG.js";import"./AccountSelector-i-IWhdDw.js";import"./SearchField-X_fIncPy.js";import"./MenuListItem-3KQ-KaV-.js";import"./MenuListDivider-sHrTa_WY.js";import"./MenuItem-Cuk7Lsan.js";import"./CheckboxUncheckedIcon-BNT-KSXC.js";import"./RadioUncheckedIcon--pgnvfV7.js";import"./ItemMedia-DA5PUXxx.js";import"./AvatarGroup-BwF3AUIs.js";import"./ItemLabel-B5qCtns1.js";import"./ItemControls-pIpdIdSL.js";import"./ChevronRight-DVYoaSTg.js";import"./FieldBase-CDTU3pkl.js";import"./Field-BCp0eTi1.js";import"./Label-yvSeZzgv.js";import"./Input-BHKhPwjq.js";import"./useMenu-BNU9-_2e.js";import"./Switch-BiVQGpN3.js";import"./AccountMenu-Bfkzij9P.js";import"./GlobalMenu-D1GQCYWF.js";import"./Checkmark-C2fWu3cj.js";import"./ArrowUndo-DnR6aMQh.js";import"./Globe-C_890UU7.js";import"./BreadcrumbsLink-DwTn-0ym.js";import"./ArrowRight-DeOLXJ3g.js";import"./Footer-Zkjegxbc.js";import"./useAccountMenu-CJUalA80.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
