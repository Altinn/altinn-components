var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a6 as t,a9 as A,x as y}from"./iframe-CHrIw2La.js";import{u as j,g as z}from"./accountDataFetchers-H0goW91d.js";import{a as C}from"./inboxMenu-C3jaYPGP.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-wLklAaPT.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-CGqnhMQw.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-BHRCgjWg.js";import{u as U}from"./useLayout-x7uOgrwi.js";import{a as D}from"./useLocale-CrBESJAn.js";import{F as E}from"./Flex-D3C0HXvY.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-DmGvgLYb.js";import"./name-Dr5DH52l.js";import"./HeartFill-ym9X3Yho.js";import"./InboxFill-DcoUzy17.js";import"./Plus-Dd7vCpZJ.js";import"./PersonCircle-B7AfG5HJ.js";import"./Bookmark-Bhqx6IL5.js";import"./Archive-ByX1YQa3.js";import"./Trash-I13srgRH.js";import"./InformationSquare-KW4NQtQO.js";import"./globalMenu-DwwA9-x_.js";import"./Buildings2-jtpx-q0d.js";import"./MenuGrid-G0GVneN4.js";import"./MagnifyingGlass-nwRtFTFk.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-ChysgerJ.js";import"./CookieBanner-weWlRYNz.js";import"./Heading-CQfghn16.js";import"./useHighlightedText-DRlhhBgP.js";import"./Typography-BaLs3PTx.js";import"./Link-CvliwsED.js";import"./Banner-CiptABPy.js";import"./GlobalHeader-BlA07TUI.js";import"./GlobalAccountButton-DvRPww56.js";import"./Avatar-OItirj4r.js";import"./ChevronDown-LTyKGgxn.js";import"./Enter-DMEV-nSl.js";import"./GlobalMenuButton-DjywUOp7.js";import"./MenuHamburger-Y7e4-7lS.js";import"./Badge-DszhADlS.js";import"./Tooltip-Csrn_JYi.js";import"./ChevronUp-D5u10vAr.js";import"./Dropdown-BoDvFAz7.js";import"./AccountSelector-C6xvUZkz.js";import"./SearchField-DsfxNW9V.js";import"./MenuListItem-CoZ_26cf.js";import"./MenuListDivider-BN4NekVA.js";import"./MenuItem-CsrYzC_q.js";import"./CheckboxUncheckedIcon-DIURA0FV.js";import"./RadioUncheckedIcon-D4s0xYa3.js";import"./ItemMedia-ChVL488S.js";import"./AvatarGroup-C07UlIx1.js";import"./ItemLabel-wm5NzTU4.js";import"./ItemControls-BDRo-FHD.js";import"./ChevronRight-CR30_9Wu.js";import"./FieldBase-P7yogLuD.js";import"./Field-D57s-_KJ.js";import"./Label-DKkWOr-F.js";import"./Input-DxWRXSmX.js";import"./useMenu-C8dV6tP7.js";import"./Switch-CjkarhJ7.js";import"./AccountMenu-BSsZGBQj.js";import"./GlobalMenu-YWM0KdBs.js";import"./Checkmark-V7K3XRjr.js";import"./ArrowUndo-BNQqEwSO.js";import"./Globe-BQxDPeA3.js";import"./BreadcrumbsLink-Du0SojZ1.js";import"./ArrowRight-DNhGNBMa.js";import"./Footer-DeLjV7wZ.js";import"./useAccountMenu-BLk6zgn2.js";const ao={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
selector behaves alongside the header, sidebar and global menu. The same
cases are available as standalone-component stories under Layout/AccountSelector.`}}},args:{theme:"subtle",skipLink:_,header:I,footer:M,sidebar:{menu:C},children:t.jsxs(E,{align:"center",justify:"center",style:{border:"1px dashed",width:"100%",height:"100%",gap:5},children:["Content",t.jsx("a",{href:"https://altinn.no",children:"with a focusable item"})]}),color:"company",accountSelectionAsMain:void 0},argTypes:{color:{control:"select",options:["company","neutral","person"]},accountSelectionAsMain:{control:"select",options:[!0,!1,void 0]}}},p=o(({args:e,parties:s})=>{const a=U(e),m=D({accountId:"diaspora"}),g=R(s);return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...a,header:{...a.header,accountSelector:g,globalMenu:m},children:e.children})})},"AccountSelectorDemo"),n=o(e=>{const s=U(e),a=D({accountId:"diaspora"}),[m,g]=A.useState([]),[b,v]=A.useState(!1),[L,x]=A.useState(f),T=z(),F=j({partyListDTO:T,favoriteAccountUuids:m,onToggleFavorite:o(r=>{g(h=>h.includes(r)?h.filter(P=>P!==r):[...h,r])},"onToggleFavorite"),selfAccountUuid:f,currentAccountUuid:L,onSelectAccount:o(r=>{x(r)},"onSelectAccount"),languageCode:"nb",isLoading:!1,showDeletedUnits:b,onShowDeletedUnitsChange:o(r=>{v(r)},"onShowDeletedUnitsChange")});return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...s,header:{...s.header,accountSelector:F,globalMenu:a},children:e.children})})},"UsingUseAccountHook"),c=o(e=>t.jsx(p,{args:e,parties:l(3)}),"ThreeAccounts"),i=o(e=>t.jsx(p,{args:e,parties:l(4,1)}),"FourAccountsOneDeleted"),u=o(e=>t.jsx(p,{args:e,parties:l(6,3)}),"SixAccountsThreeDeleted"),d=o(e=>t.jsx(p,{args:e,parties:l(10)}),"TenAccountsNoneDeleted"),no=["UsingUseAccountHook","ThreeAccounts","FourAccountsOneDeleted","SixAccountsThreeDeleted","TenAccountsNoneDeleted"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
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
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(3)} />",...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(4, 1)} />",...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(6, 3)} />",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(10)} />",...d.parameters?.docs?.source}}};export{i as FourAccountsOneDeleted,u as SixAccountsThreeDeleted,d as TenAccountsNoneDeleted,c as ThreeAccounts,n as UsingUseAccountHook,no as __namedExportsOrder,ao as default};
