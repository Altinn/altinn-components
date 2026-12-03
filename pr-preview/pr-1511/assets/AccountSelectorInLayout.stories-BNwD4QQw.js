var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-CS2a31VR.js";import{u as j,g as z}from"./accountDataFetchers-DbJ6lixh.js";import{a as C}from"./inboxMenu-wmxgn8o1.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-CnrmZHYo.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-dYNEF90t.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-B9ZRHMa2.js";import{u as U}from"./useLayout-tsVjvQ99.js";import{a as D}from"./useLocale-DOxXmpo_.js";import{F as E}from"./Flex-ujql-u-R.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-5jh3v3no.js";import"./name-Dr5DH52l.js";import"./HeartFill-Dbmg4M08.js";import"./InboxFill-DekSYTeb.js";import"./Plus-ar2dVQ5X.js";import"./PersonCircle-FmCFCBx4.js";import"./Bookmark-DIcAjQ8N.js";import"./Archive-DS_A1Cz7.js";import"./Trash-DROnZ0ky.js";import"./InformationSquare-CxRWPv8J.js";import"./globalMenu-DOjW0MYA.js";import"./Buildings2-DqobwE_E.js";import"./MenuGrid-BdfyxmHl.js";import"./MagnifyingGlass-DyM0zQcd.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-CmT70oxX.js";import"./CookieBanner-b4gY-hzu.js";import"./Heading-1pDV3dSx.js";import"./useHighlightedText-r3TdoBh6.js";import"./Typography-BLsyzTEk.js";import"./Link-CPPBrRAh.js";import"./Banner-Cwr3L5Rp.js";import"./GlobalHeader-C-hdtY81.js";import"./GlobalAccountButton-CdZHjCWV.js";import"./Avatar-B7YTRPQT.js";import"./ChevronDown-O2uTkpgu.js";import"./Enter-CW-Un4KN.js";import"./GlobalMenuButton-t_UaxU8Z.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-CdGd6NxF.js";import"./Badge-CB_RsKFM.js";import"./Tooltip-D78uT3uj.js";import"./ChevronUp-BN3PlSJL.js";import"./Dropdown-B27qmHm4.js";import"./AccountSelector-DIHykwiH.js";import"./SearchField-D6ewJEq_.js";import"./MenuListItem-C--FMvvO.js";import"./MenuListDivider-C5vk67JO.js";import"./MenuItem-Da6o3Lh-.js";import"./CheckboxUncheckedIcon-Xn3Phoo5.js";import"./RadioUncheckedIcon-BOpcVtGN.js";import"./ItemMedia-CXgNI3RQ.js";import"./AvatarGroup-CtVgCRr4.js";import"./ItemLabel-DdXa5IgR.js";import"./ItemControls-BruSQbB7.js";import"./ChevronRight-QIAe1ayV.js";import"./FieldBase-B2bx557g.js";import"./Field-VQIQBcxE.js";import"./Label-CPnyaMWI.js";import"./Input-Dn9WGicS.js";import"./useMenu-CCVX8wQh.js";import"./Switch-e_x4d85n.js";import"./AccountMenu-CDE1Hmri.js";import"./GlobalMenu-CqEv-iAW.js";import"./Checkmark-BAET6CfA.js";import"./ArrowUndo-tfdS1b9z.js";import"./Globe-DGUYFJIO.js";import"./BreadcrumbsLink-8voOgLGc.js";import"./ArrowRight-qKS9gwQK.js";import"./Footer-1oZ22Zbm.js";import"./useAccountMenu-Cj2HenWZ.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
