var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a6 as t,a9 as A,x as y}from"./iframe-BxWaoqj6.js";import{u as j,g as z}from"./accountDataFetchers-DT-8hg56.js";import{a as C}from"./inboxMenu-28hgPzNT.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-uluu3zWe.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-BBCJe8bW.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-61e24jiV.js";import{u as U}from"./useLayout--ymyu1s9.js";import{a as D}from"./useLocale-CRYuv3I8.js";import{F as E}from"./Flex-Bp8rOj83.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-seeiwdY3.js";import"./name-Dr5DH52l.js";import"./HeartFill-BISH4QnJ.js";import"./InboxFill-3I4PISJj.js";import"./Plus-B3MDbgHw.js";import"./PersonGroup-DpxuUYrj.js";import"./Bookmark-DHSEHzZ-.js";import"./Archive-D5OVS1z4.js";import"./Trash-dpefkm4S.js";import"./InformationSquare-vWE2_kYB.js";import"./localeSwitcher-3IA8nDUO.js";import"./MenuGrid-Dh4yoAK4.js";import"./MagnifyingGlass-CL1CHdMD.js";import"./Buildings2-DAiJeIgN.js";import"./Bell-BBOk3BBU.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-BC4LOzqG.js";import"./CookieBanner-svRXL7vE.js";import"./Heading-CVggwL1y.js";import"./useHighlightedText-Ce00kPv4.js";import"./Typography-BzRcBAI3.js";import"./Link-C8vizP64.js";import"./Banner-BiSkh7vk.js";import"./GlobalHeader-D1yd5orK.js";import"./GlobalAccountButton-CFrLBb0-.js";import"./Avatar-DLuAbd1f.js";import"./ChevronDown-CW1ecCvx.js";import"./Enter-BYQGbGTZ.js";import"./GlobalMenuButton-CXKYZvUN.js";import"./MenuHamburger-CrTPYJHh.js";import"./Badge-D1--qa_C.js";import"./Tooltip-CK9GZcSm.js";import"./ChevronUp-qghFeEn-.js";import"./Dropdown-Ctr0zN8b.js";import"./AccountSelector-DsmKiHD4.js";import"./SearchField-BTZ93L-V.js";import"./MenuListItem-nEGtZGGR.js";import"./MenuListDivider-Dag_T1yY.js";import"./MenuItem-Dt3PLlxK.js";import"./CheckboxUncheckedIcon-DAuabLrG.js";import"./RadioUncheckedIcon-ByRX_2LB.js";import"./ItemMedia-D9ET2jDL.js";import"./AvatarGroup-q3934wy9.js";import"./ItemLabel-CuOZLQYJ.js";import"./ItemControls-Bq3MTIam.js";import"./ChevronRight-DCNaUSF-.js";import"./FieldBase-Dqb8O7n0.js";import"./Field-DmH9AhID.js";import"./Label-8X40YOKl.js";import"./Input-D9lwScMC.js";import"./useMenu-Dkf53BM9.js";import"./Switch-Cp7b7nl7.js";import"./AccountMenu-gb_oGxEw.js";import"./GlobalMenu-DhwPzeY1.js";import"./Checkmark-BesvHcxN.js";import"./ArrowUndo-Hhu4MjPg.js";import"./Globe-CueeHJsQ.js";import"./BreadcrumbsLink-CAzyXT5H.js";import"./ArrowRight-CJoMPM1G.js";import"./Footer-I5E1lQ-S.js";import"./useAccountMenu-CydVJZeO.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
