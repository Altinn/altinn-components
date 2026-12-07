var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-YeRSlJ9A.js";import{u as j,g as z}from"./accountDataFetchers-BakldL64.js";import{a as C}from"./inboxMenu-C8Y6RspE.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-DcLkHoSD.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-Bds3rOJs.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-CdCfqrCg.js";import{u as U}from"./useLayout-ClDGWRht.js";import{a as D}from"./useLocale-TG3jzGi8.js";import{F as E}from"./Flex-UuIU89QQ.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-DRzRPnnD.js";import"./name-Dr5DH52l.js";import"./HeartFill-y573YwBw.js";import"./InboxFill-BQxeovhG.js";import"./Plus-DteR2Ei1.js";import"./PersonCircle-Dv5IyB0N.js";import"./Bookmark-C7AkwaCk.js";import"./Archive-CQW0ny1l.js";import"./Trash-CHoE2Jub.js";import"./InformationSquare-B1eVs0dJ.js";import"./globalMenu-DTbLwTWP.js";import"./Buildings2-W78Bo0yj.js";import"./MenuGrid-DoTth4k3.js";import"./MagnifyingGlass-C0WU-JEj.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-BEWLS7yL.js";import"./CookieBanner-DPRbbz1s.js";import"./Heading-T0wCuiQy.js";import"./useHighlightedText-bxHcTkKK.js";import"./Typography-u6q4tno2.js";import"./Link-ln41YzxP.js";import"./Banner-DeL_IlOD.js";import"./GlobalHeader-Be7BS4sw.js";import"./GlobalAccountButton-B63Pr3fB.js";import"./Avatar-BxK-zm77.js";import"./ChevronDown-Cqk_zww2.js";import"./Enter-sjB7acI7.js";import"./GlobalMenuButton-B8ygIbjk.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-BUV80TEa.js";import"./Badge-CkzM_APF.js";import"./Tooltip-6XoXwlTt.js";import"./ChevronUp-BpmeXowt.js";import"./Dropdown-CEbaaXpg.js";import"./AccountSelector-DnD-ShiK.js";import"./SearchField-BGbrLakl.js";import"./MenuListItem-BmypRwnJ.js";import"./MenuListDivider-CtsO-Oqv.js";import"./MenuItem-DeEUIZGO.js";import"./CheckboxUncheckedIcon-Dx04Q3vo.js";import"./RadioUncheckedIcon-DV2W8yZv.js";import"./ItemMedia-CTjyT9Jw.js";import"./AvatarGroup-B_1cMmZx.js";import"./ItemLabel-DIp1gcMl.js";import"./ItemControls-DUH_2y6Y.js";import"./ChevronRight-BBPQh7Fe.js";import"./FieldBase-CD572keS.js";import"./Field-BcQxY2Pn.js";import"./Label-B23M88cu.js";import"./Input-CmzwgBJm.js";import"./useMenu-D8X6PUBc.js";import"./Switch-qe0fFGo8.js";import"./AccountMenu-BoI4FVci.js";import"./GlobalMenu-BqHGrgS-.js";import"./Checkmark-CB9fCJL8.js";import"./ArrowUndo-Ck5r-1eL.js";import"./Globe-CPAO-lPk.js";import"./BreadcrumbsLink-DX6Gh1-u.js";import"./ArrowRight-BuafOCxP.js";import"./Footer-6FG-by--.js";import"./useAccountMenu-B2X-CGvr.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
