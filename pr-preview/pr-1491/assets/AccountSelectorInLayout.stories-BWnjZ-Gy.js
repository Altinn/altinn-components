var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-C66-Y8Qg.js";import{u as j,g as z}from"./accountDataFetchers-CKVi6uMf.js";import{a as C}from"./inboxMenu-CtGKVipa.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-B1ssh08l.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-BJPpjFX4.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-D33VsPBO.js";import{u as U}from"./useLayout-sh3iJ28u.js";import{a as D}from"./useLocale-BHUGptlU.js";import{F as E}from"./Flex-BV_SHGZz.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-DlFlwnlx.js";import"./name-Dr5DH52l.js";import"./HeartFill-DPXBkNO9.js";import"./InboxFill-DRUhdIEV.js";import"./Plus-BYDV72kR.js";import"./PersonGroup-Ipq0IPwn.js";import"./Bookmark-CFc-MB26.js";import"./Archive-DFdqAbUQ.js";import"./Trash-DHRpm39b.js";import"./InformationSquare-DCt3N9jY.js";import"./localeSwitcher-C5M83u-d.js";import"./MenuGrid-BQH_zv-l.js";import"./MagnifyingGlass-CWRulK8y.js";import"./Buildings2-BokqGWrz.js";import"./Bell-DBYGj2EF.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-DpFkpBij.js";import"./CookieBanner-DofFnSUU.js";import"./Heading-CyI0sZPN.js";import"./useHighlightedText-BeWjtLO_.js";import"./Typography-akkBnW_9.js";import"./Link-B_1PPpgi.js";import"./Banner-DVPSxkUg.js";import"./GlobalHeader-tdsybYMr.js";import"./GlobalAccountButton-BGwLVnTp.js";import"./Avatar-BqbvlXcW.js";import"./ChevronDown-C1GJLmNO.js";import"./Enter-B_nmv8Tt.js";import"./GlobalMenuButton-CYEbRcCu.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger--qGe1G4C.js";import"./Badge-CuQqBuVW.js";import"./Tooltip-DXxx8lTP.js";import"./ChevronUp-BtgdC1sV.js";import"./Dropdown-BZtOx1v6.js";import"./AccountSelector-DTY1BUwF.js";import"./SearchField-RoXeZFTG.js";import"./MenuListItem-DT5RhXlh.js";import"./MenuListDivider-DLtj0r7I.js";import"./MenuItem-Bdt-GhdB.js";import"./CheckboxUncheckedIcon-CwvV0JGG.js";import"./RadioUncheckedIcon-G_itYChx.js";import"./ItemMedia-DT_lYFGx.js";import"./AvatarGroup-CZANyuUw.js";import"./ItemLabel-Cj1-Ixfo.js";import"./ItemControls-B5N4adFd.js";import"./ChevronRight-BBpk_NGO.js";import"./FieldBase-CXIeCdir.js";import"./Field-CCB_q6Y3.js";import"./Label-BLM_2o4a.js";import"./Input-CZ4-SwEF.js";import"./useMenu-2AeoDgYq.js";import"./Switch-BsmHYxRv.js";import"./AccountMenu-B_AWYjsd.js";import"./GlobalMenu-BscKANXq.js";import"./Checkmark-DZAB9K_a.js";import"./ArrowUndo-B2y0a0wC.js";import"./Globe-DF66kK_P.js";import"./BreadcrumbsLink-CDSAEw4s.js";import"./ArrowRight-Czmi334C.js";import"./Footer-GDqaTOm5.js";import"./useAccountMenu-Ch3Rd73n.js";const co={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
