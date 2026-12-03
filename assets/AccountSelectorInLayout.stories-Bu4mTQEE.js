var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-DzRRTq0i.js";import{u as j,g as z}from"./accountDataFetchers-DLQ4fM2D.js";import{a as C}from"./inboxMenu-4XWXsT-o.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-Bzg7TBmO.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-BFylPxyK.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-BugsENm_.js";import{u as U}from"./useLayout-D3WPzl2f.js";import{a as D}from"./useLocale-B0vwtyfM.js";import{F as E}from"./Flex-0KEHBv7Z.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-D0yjZsp-.js";import"./name-Dr5DH52l.js";import"./HeartFill-NDDeES6Z.js";import"./InboxFill-ChQq33g2.js";import"./Plus-QQfzyRt3.js";import"./PersonCircle-zQlYPwtQ.js";import"./Bookmark-BjM8l2eG.js";import"./Archive-CipZfudZ.js";import"./Trash-fDxeuac3.js";import"./InformationSquare-5cBnm05k.js";import"./globalMenu-C4z0B8rQ.js";import"./Buildings2-u8F5dS_f.js";import"./MenuGrid-DV-v7Tqh.js";import"./MagnifyingGlass-DzfWzwD_.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-B4KJagAg.js";import"./CookieBanner-dVhiy5te.js";import"./Heading-CnKTsUG7.js";import"./useHighlightedText-DWXfA_ot.js";import"./Typography-CDdn8VOR.js";import"./Link-dBSHG3Ql.js";import"./Banner-BjIQ4_oQ.js";import"./GlobalHeader-G31oDtc5.js";import"./GlobalAccountButton-CzNiTlgv.js";import"./Avatar-DvrbrSX0.js";import"./ChevronDown-DowTcaXd.js";import"./Enter-CcbMkxtW.js";import"./GlobalMenuButton-B_ze8i7p.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-q12GAtxq.js";import"./Badge-ByPdKZ3x.js";import"./Tooltip-BJhisGML.js";import"./ChevronUp-DT2Nktyt.js";import"./Dropdown-D968cQK6.js";import"./AccountSelector-BH23HDu3.js";import"./SearchField-BFUTDN7C.js";import"./MenuListItem-DCS17uRl.js";import"./MenuListDivider-C03NurjE.js";import"./MenuItem-C0ZXE34J.js";import"./CheckboxUncheckedIcon-CvGajXRg.js";import"./RadioUncheckedIcon-pHve9LQE.js";import"./ItemMedia-D-Ez0dkl.js";import"./AvatarGroup-Da3UbA-i.js";import"./ItemLabel-B2DrF1f7.js";import"./ItemControls-L3k0D3do.js";import"./ChevronRight-CzGiPgEL.js";import"./FieldBase-CYkUBVNX.js";import"./Field-ZxVr-1uU.js";import"./Label-BNSJaNna.js";import"./Input-BfReZFE_.js";import"./useMenu-IUSfmWsi.js";import"./Switch-BnSf0hYo.js";import"./AccountMenu-v-_oz47z.js";import"./GlobalMenu-DCHT0DNE.js";import"./Checkmark-Dx6J8VQz.js";import"./ArrowUndo-B8eQSrcE.js";import"./Globe-1vRcjLUn.js";import"./BreadcrumbsLink-BACj8F__.js";import"./ArrowRight-CDBfilDm.js";import"./Footer-_fryrni7.js";import"./useAccountMenu-DXs3B_Xi.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
