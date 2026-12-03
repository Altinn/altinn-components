var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-Djj7nMx7.js";import{u as j,g as z}from"./accountDataFetchers-Dq2xKNux.js";import{a as C}from"./inboxMenu-2ojmcsYA.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-Ckf0m8MA.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-3tBHZbk8.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-C1d8ZbaX.js";import{u as U}from"./useLayout-D34jvG5e.js";import{a as D}from"./useLocale-CI3xJsLW.js";import{F as E}from"./Flex-DiQzZ4Y_.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-CkOHN_Or.js";import"./name-Dr5DH52l.js";import"./HeartFill-Kg5LaKZs.js";import"./InboxFill-wvLN1sV5.js";import"./Plus-q8BAm1Kd.js";import"./PersonGroup-CZ0WX5rz.js";import"./Bookmark-BNQoAJeo.js";import"./Archive-CFd5tXxy.js";import"./Trash-Cktme3E3.js";import"./InformationSquare-Cp7IwSG-.js";import"./localeSwitcher-BLNOVTxQ.js";import"./MenuGrid-9MgrhlJT.js";import"./MagnifyingGlass-bpT7swm4.js";import"./Buildings2-B533ZcJG.js";import"./Bell-CjCR1JSf.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-Q7dU03h4.js";import"./CookieBanner-Dt70ZQ3x.js";import"./Heading-BqR6wBtk.js";import"./useHighlightedText-C5bx2wc4.js";import"./Typography-bbezlo5e.js";import"./Link-BkClupVK.js";import"./Banner-Czw7cbmA.js";import"./GlobalHeader-BWwgiY_1.js";import"./GlobalAccountButton-vixjyMXW.js";import"./Avatar-CHE3z6tU.js";import"./ChevronDown-NFD35AUZ.js";import"./Enter-CMmHQpsb.js";import"./GlobalMenuButton-BZcvXQRt.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-CFeauwWw.js";import"./Badge-F8vg1oHu.js";import"./Tooltip-BrOTrN7O.js";import"./ChevronUp-tStyo-Bw.js";import"./Dropdown-UMHy3Yb4.js";import"./AccountSelector-C2cuQNNO.js";import"./SearchField-y34helrw.js";import"./MenuListItem-C3NjqRYA.js";import"./MenuListDivider-ByMudUDz.js";import"./MenuItem-D0NJuERd.js";import"./CheckboxUncheckedIcon-QU-pW8bZ.js";import"./RadioUncheckedIcon-B-jBTO-Q.js";import"./ItemMedia-CjlqZw8f.js";import"./AvatarGroup-Kr_9EF3d.js";import"./ItemLabel-BQ5U9KFr.js";import"./ItemControls-BBwmii7W.js";import"./ChevronRight-cpcT8Hoz.js";import"./FieldBase-uHUJds5A.js";import"./Field-CP0FcgzQ.js";import"./Label-C5BDyr1L.js";import"./Input-C_cWayf2.js";import"./useMenu-NpRCfHXE.js";import"./Switch-PlpCJdrV.js";import"./AccountMenu-U72NZuD4.js";import"./GlobalMenu-DqgcdvIy.js";import"./Checkmark-XhjCJJZT.js";import"./ArrowUndo-CEhMigQe.js";import"./Globe-DrlTzLfy.js";import"./BreadcrumbsLink-CqKXNNr-.js";import"./ArrowRight-Du6LQQqF.js";import"./Footer-DZ5wSGb3.js";import"./useAccountMenu-9D_8N-YO.js";const co={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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
