var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-DihyAqWX.js";import{u as j,g as z}from"./accountDataFetchers-BHUfXU57.js";import{a as C}from"./inboxMenu-DON54GTD.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-yAITgAbc.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-B2u7mkTZ.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-FrAVOsJ3.js";import{u as U}from"./useLayout-CyLXDQ0f.js";import{a as D}from"./useLocale-BPaNrfXw.js";import{F as E}from"./Flex-Wj_cjTuc.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-LM_py2lr.js";import"./name-Dr5DH52l.js";import"./HeartFill-lWAgSXUn.js";import"./InboxFill-DI_wx3IQ.js";import"./Plus-CQ-x7YfO.js";import"./PersonGroup-Z_ltJuOB.js";import"./Bookmark-D5xac9pc.js";import"./Archive-ClFujsZA.js";import"./Trash-BlzOilLP.js";import"./InformationSquare-DRLl7I6M.js";import"./localeSwitcher-Bt1Lehwe.js";import"./MenuGrid-DKwwtpzC.js";import"./MagnifyingGlass-DHUD4Vo8.js";import"./Buildings2-BN6ogb9L.js";import"./Bell-KYYBdbJj.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-DHugh9oV.js";import"./CookieBanner-BTT7kl-u.js";import"./Heading-D_1Tn1SN.js";import"./useHighlightedText-DID1XEzP.js";import"./Typography-Bk23k_1J.js";import"./Link-uC7vQigT.js";import"./Banner-BpT3SDKa.js";import"./GlobalHeader-BDwQIFaC.js";import"./GlobalAccountButton-CwgItehV.js";import"./Avatar-DB9DNQAt.js";import"./ChevronDown-D7xqfhqs.js";import"./Enter-Dw1sWy5C.js";import"./GlobalMenuButton-tTweWTfQ.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-CB-V57CA.js";import"./Badge-yIh9SUDr.js";import"./Tooltip-Dkc2oL6s.js";import"./ChevronUp-DgeEv4nK.js";import"./Dropdown-Y_xshAVR.js";import"./AccountSelector-CNHmBcbW.js";import"./SearchField-Cuc7WkFD.js";import"./MenuListItem-BE67jGEV.js";import"./MenuListDivider-BiwZMeKw.js";import"./MenuItem-D5DULfCz.js";import"./CheckboxUncheckedIcon-UPnnsFrZ.js";import"./RadioUncheckedIcon-B_ukpwze.js";import"./ItemMedia-sfZQjtmf.js";import"./AvatarGroup-DckDfP1g.js";import"./ItemLabel-Bx-AmqLg.js";import"./ItemControls-O-PahTe7.js";import"./ChevronRight-CiG2nsUe.js";import"./FieldBase-DIG_rA8b.js";import"./Field-CIF0_d9C.js";import"./Label-DRG2RCpC.js";import"./Input-C91v5KXB.js";import"./useMenu-4TzedGa1.js";import"./Switch-DCEr235h.js";import"./AccountMenu-2MECFbAd.js";import"./GlobalMenu-BPIT15H0.js";import"./Checkmark-B9iLR0nO.js";import"./ArrowUndo-DM9FjWSN.js";import"./Globe-k1nkd2-e.js";import"./BreadcrumbsLink-B5STu3wH.js";import"./ArrowRight-CqCoVgcD.js";import"./Footer-DzAG3PWy.js";import"./useAccountMenu-Drg1HOoy.js";const co={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
selector behaves alongside the header, sidebar and global menu. The same
cases are available as standalone-component stories under Layout/AccountSelector.`}}},args:{theme:"subtle",skipLink:_,header:I,footer:M,sidebar:{menu:C},children:t.jsxs(E,{align:"center",justify:"center",style:{border:"1px dashed",width:"100%",height:"100%",gap:5},children:["Content",t.jsx("a",{href:"https://altinn.no",children:"with a focusable item"})]}),color:"company",accountSelectionAsMain:void 0},argTypes:{color:{control:"select",options:["company","neutral","person"]},accountSelectionAsMain:{control:"select",options:[!0,!1,void 0]}}},p=o(({args:e,parties:s})=>{const a=U(e),m=D({accountId:"diaspora"}),g=R(s);return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...a,header:{...a.header,accountSelector:g,globalMenu:m},children:e.children})})},"AccountSelectorDemo"),n=o(e=>{const s=U(e),a=D({accountId:"diaspora"}),[m,g]=A.useState([]),[b,v]=A.useState(!1),[L,x]=A.useState(f),T=z(),F=j({partyListDTO:T,favoriteAccountUuids:m,onToggleFavorite:o(r=>{g(h=>h.includes(r)?h.filter(P=>P!==r):[...h,r])},"onToggleFavorite"),selfAccountUuid:f,currentAccountUuid:L,onSelectAccount:o(r=>{x(r)},"onSelectAccount"),languageCode:"nb",isLoading:!1,showDeletedUnits:b,onShowDeletedUnitsChange:o(r=>{v(r)},"onShowDeletedUnitsChange")});return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...s,header:{...s.header,accountSelector:F,globalMenu:a},children:e.children})})},"UsingUseAccountHook"),c=o(e=>t.jsx(p,{args:e,parties:l(3)}),"ThreeAccounts"),i=o(e=>t.jsx(p,{args:e,parties:l(4,1)}),"FourAccountsOneDeleted"),u=o(e=>t.jsx(p,{args:e,parties:l(6,3)}),"SixAccountsThreeDeleted"),d=o(e=>t.jsx(p,{args:e,parties:l(10)}),"TenAccountsNoneDeleted"),io=["UsingUseAccountHook","ThreeAccounts","FourAccountsOneDeleted","SixAccountsThreeDeleted","TenAccountsNoneDeleted"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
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
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(3)} />",...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(4, 1)} />",...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(6, 3)} />",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(10)} />",...d.parameters?.docs?.source}}};export{i as FourAccountsOneDeleted,u as SixAccountsThreeDeleted,d as TenAccountsNoneDeleted,c as ThreeAccounts,n as UsingUseAccountHook,io as __namedExportsOrder,co as default};
