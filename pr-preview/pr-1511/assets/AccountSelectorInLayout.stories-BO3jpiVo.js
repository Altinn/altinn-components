var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-C46QQvZW.js";import{u as j,g as z}from"./accountDataFetchers-CqClLecZ.js";import{a as C}from"./inboxMenu-JZqcj2iF.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-C4VvyhIs.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-DR5d_SNu.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-DhDe53i2.js";import{u as U}from"./useLayout-RYQMx49M.js";import{a as D}from"./useLocale-CInP5OIn.js";import{F as E}from"./Flex-DTdLgBtO.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-i5Kf3Izq.js";import"./name-Dr5DH52l.js";import"./HeartFill-D0y_jDaf.js";import"./InboxFill-BYGs9OOM.js";import"./Plus-gVBmmShN.js";import"./PersonCircle-dxv88JXk.js";import"./Bookmark-vdKsObYs.js";import"./Archive-D11ysELy.js";import"./Trash-B0vwmCp0.js";import"./InformationSquare-DqNocXis.js";import"./globalMenu-DcbclF1g.js";import"./Buildings2-BbbdiN1N.js";import"./MenuGrid-B4dET9N5.js";import"./MagnifyingGlass-DDNGxOIZ.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-BjavHnLz.js";import"./CookieBanner-DaHcUonB.js";import"./Heading-DfsSFnmA.js";import"./useHighlightedText-DWZLfV81.js";import"./Typography-DH91-W4s.js";import"./Link-CMLQmBlW.js";import"./Banner-CrTnNDxz.js";import"./GlobalHeader-DW-FZJ60.js";import"./GlobalAccountButton-Dtp0xOY2.js";import"./Avatar-Db2ed2uU.js";import"./ChevronDown-CqkHxWPV.js";import"./Enter-BuBOl-3t.js";import"./GlobalMenuButton-DV4uSz-o.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-Du3Par1p.js";import"./Badge-DeRvBitZ.js";import"./Tooltip-B2JRNLJb.js";import"./ChevronUp-CRgr8MA5.js";import"./Dropdown-N7SOoGhZ.js";import"./AccountSelector-Ca_-JwlI.js";import"./SearchField-ChcqUgz-.js";import"./MenuListItem-HZo4-9tQ.js";import"./MenuListDivider-DD849hWs.js";import"./MenuItem-BbhjaW6_.js";import"./CheckboxUncheckedIcon-6PpIzf7z.js";import"./RadioUncheckedIcon-DQsB3Wmm.js";import"./ItemMedia-CYdVPzO3.js";import"./AvatarGroup-B4ld7SaB.js";import"./ItemLabel-flXe__Nc.js";import"./ItemControls-BtLX3MUI.js";import"./ChevronRight-q1S9DEAI.js";import"./FieldBase-4mwEUztj.js";import"./Field-BlB_EjT-.js";import"./Label-Ck_yDBKf.js";import"./Input-BCVIyxsJ.js";import"./useMenu-B8w0UiGS.js";import"./Switch-PT0K6du0.js";import"./AccountMenu-3X8KDaBo.js";import"./GlobalMenu-DFAXfJDT.js";import"./Checkmark-BXSRWwq-.js";import"./ArrowUndo-Dv21T9Sn.js";import"./Globe-BJ6nDEX9.js";import"./BreadcrumbsLink-CtrE5Iaf.js";import"./ArrowRight-_HyypbW7.js";import"./Footer-D1z9rL7_.js";import"./useAccountMenu-ChChiV7d.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
