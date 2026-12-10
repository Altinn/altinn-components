var G=Object.defineProperty;var r=(t,u)=>G(t,"name",{value:u,configurable:!0});import{a7 as a,x as g,aa as A}from"./iframe-CI2DOTSa.js";import{G as d}from"./GlobalHeader-BZpqVwd2.js";import{u as v}from"./useGlobalHeader-DeqLoVK-.js";import{u as I,a as E,g as D}from"./accountDataFetchers-YJ2w5bwq.js";import{h as M}from"./header-Bg6eH_jR.js";import{a as L}from"./useLocale-BWCHns6G.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-B40ZOq6X.js";import"./GlobalAccountButton-DR5hK5Vx.js";import"./Avatar-B--3hL2w.js";import"./ChevronDown-Dr9FGYtM.js";import"./Enter-U3oN2-x1.js";import"./GlobalMenuButton-BHh7zwd2.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-ri3hvlWR.js";import"./Badge-BvcYdZHl.js";import"./Tooltip-Bz9zpbxy.js";import"./ChevronUp-BofmL045.js";import"./Dropdown-C6x-ubRs.js";import"./AccountSelector-CKp0uuy5.js";import"./SearchField-CZYdsxKt.js";import"./MagnifyingGlass-mWsCKvsr.js";import"./MenuListItem-DgKzHAJH.js";import"./MenuListDivider-B3qO0ECa.js";import"./MenuItem-oMkkpdVp.js";import"./CheckboxUncheckedIcon-J0MA2C9M.js";import"./RadioUncheckedIcon-DIRzNXB8.js";import"./ItemMedia-B08rTNFu.js";import"./AvatarGroup-BKhrKcm9.js";import"./ItemLabel-arNhUSiZ.js";import"./Heading-DXdw1r5U.js";import"./useHighlightedText-CbfmAxv-.js";import"./ItemControls-BiSDPHZj.js";import"./ChevronRight-CKWuyEpl.js";import"./FieldBase-BcO4aKFU.js";import"./Typography-BxEcaSQX.js";import"./Field-VaLL_i6f.js";import"./Label-BzVDMx1f.js";import"./Input-DwENvugx.js";import"./useMenu-xK80mrvP.js";import"./InformationSquare-CY9vkcRG.js";import"./Switch-CSBvC306.js";import"./AccountMenu-93B4R70s.js";import"./GlobalMenu-DqH9vvsm.js";import"./Checkmark-DFtoIveK.js";import"./ArrowUndo-DBtzu1YP.js";import"./Globe-xo2CVnfx.js";import"./localeSwitcher-BuKkEbKR.js";import"./InboxFill-Bv3Ehd0t.js";import"./PersonCircle-CIpMcfov.js";import"./MenuGrid-Ct8bITzx.js";import"./Buildings2-MvQ1ytvR.js";import"./Heart-BnX8gaQF.js";import"./Bell-FIxAzRxw.js";import"./Bookmark-C9ZEoZX0.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DN2drLrw.js";import"./Trash-pjsrf1QL.js";import"./name-Dr5DH52l.js";import"./HeartFill-CI-n76Qq.js";import"./useAccountMenu-DAeUYy4_.js";const{expect:e,userEvent:b,waitFor:h,within:s}=__STORYBOOK_MODULE_TEST__,Ke={title:"Layout/GlobalHeader",component:d,tags:["autodocs"],parameters:{layout:"fullscreen"},args:{...M}},y=r(()=>{const t=v({state:"loggedOut"});return a.jsx(g,{children:a.jsx(d,{...t})})},"Login"),x=r(()=>{const t=L({accountId:"diaspora"}),[u,i]=A.useState([]),[n,c]=A.useState("167536b5-f8ed-4c5a-8f48-0279507e53ae"),m=D(),S=I({partyListDTO:m,favoriteAccountUuids:u,onToggleFavorite:r(o=>{i(l=>l.includes(o)?l.filter(f=>f!==o):[...l,o])},"onToggleFavorite"),selfAccountUuid:"167536b5-f8ed-4c5a-8f48-0279507e53ae",currentAccountUuid:n,onSelectAccount:r(o=>{c(o)},"onSelectAccount"),languageCode:"nb",isLoading:!1});return a.jsx(g,{children:a.jsx(d,{globalMenu:t,accountSelector:S})})},"LoggedIn"),B={parameters:{screenshot:{skip:!0}},render:r(()=>{const t=v({state:"loggedIn"});return a.jsx(g,{children:a.jsx(d,{...t})})},"render"),play:r(async({canvasElement:t})=>{const u=t.ownerDocument,i=u.querySelector("#header-menu-root > button"),n=u.getElementById("header-menu-panel");e(i).not.toHaveAttribute("aria-haspopup"),e(i).toHaveAttribute("aria-expanded","false"),await b.click(i),await h(()=>e(i).toHaveAttribute("aria-expanded","true")),e(i).toHaveAttribute("aria-controls",n.id),e(n).not.toHaveAttribute("role"),e(n).not.toHaveAttribute("aria-modal");const c=s(n).getByRole("navigation");e(s(c).getAllByRole("list").length).toBeGreaterThan(0),e(s(c).getAllByRole("listitem").length).toBeGreaterThan(0),e(n.querySelectorAll('[role="menu"], [role="menuitem"], [role="menuitemradio"], [role="radiogroup"], [aria-haspopup]')).toHaveLength(0),e(s(c).getByRole("link",{name:"Innboks"})).toHaveAttribute("href"),e(s(c).getByRole("link",{name:"Din profil"})).toBeInTheDocument(),e(s(c).queryByRole("link",{name:"Språk/language"})).toBeNull(),e(s(c).getByRole("button",{name:"Språk/language"})).toBeInTheDocument(),e(i).toHaveFocus(),await b.tab(),e(c.contains(u.activeElement)).toBe(!0),await b.click(s(c).getByRole("button",{name:"Språk/language"}));const m=await s(n).findByRole("button",{name:"Bokmål"});await h(()=>e(n.querySelector("[data-id]")).toHaveFocus()),e(s(n).getByRole("heading",{name:"Språk/language"})).toBeInTheDocument(),e(m).toHaveAttribute("aria-current","true"),e(s(n).getByRole("button",{name:"English"})).not.toHaveAttribute("aria-current"),e(s(n).queryAllByRole("link")).toHaveLength(0),await b.click(n.querySelector("[data-id]")),await h(()=>e(s(n).getByRole("button",{name:"Språk/language"})).toHaveFocus()),await b.keyboard("{Escape}"),await h(()=>e(i).toHaveAttribute("aria-expanded","false")),await h(()=>e(i).toHaveFocus());const p=s(t).getByRole("button",{name:/^Bytt aktør: \S/});e(p).toHaveAttribute("aria-haspopup","dialog"),e(p).toHaveAttribute("aria-expanded","false"),await b.click(p),await h(()=>e(p).toHaveAttribute("aria-controls","header-account")),e(u.getElementById("header-account")?.tagName).toBe("DIALOG")},"play")},H=r(()=>{const t=v({currentAccountIndex:5});return a.jsx(g,{children:a.jsx(d,{...t})})},"CompanyAccount"),U=r(()=>{const t=v({currentAccountIndex:5});return a.jsx(d,{...t,disableAccountSelection:!0})},"DisabledAccountSelection"),w=r(()=>{const t=v({});return a.jsx(g,{children:a.jsx(d,{...t,badge:{label:"Beta",color:"person"}})})},"WithCustomBadge"),R=r(()=>{const t=v({state:"loading"});return a.jsx(g,{children:a.jsx(d,{...t})})},"Loading"),P=r(()=>{const{globalMenu:t,accountSelector:u,onLoginClick:i,locale:n}=v({state:"loading"});return a.jsx(g,{children:a.jsx(d,{globalMenu:t,accountSelector:u,onLoginClick:i,locale:n,disableAccountSelection:!0})})},"LoadingDisabledAccountSelection"),k=r(()=>{const t=L({accountId:"diaspora"}),[u,i]=A.useState([]),n=E(1e3),c=n.find(o=>o.type==="Person"||o.type==="SelfIdentified")?.partyUuid,[m,p]=A.useState(c),S=I({partyListDTO:n,favoriteAccountUuids:u,onToggleFavorite:r(o=>{i(l=>l.includes(o)?l.filter(f=>f!==o):[...l,o])},"onToggleFavorite"),selfAccountUuid:c,currentAccountUuid:m,onSelectAccount:r(o=>{p(o)},"onSelectAccount"),languageCode:"nb",isLoading:!1,virtualized:!0});return a.jsx(g,{children:a.jsx(d,{globalMenu:t,accountSelector:S})})},"WithVirtualizationEnabled"),F=r(()=>{const t=L({accountId:"diaspora"}),[u,i]=A.useState([]),n=E(2),c=n.find(o=>o.type==="Person"||o.type==="SelfIdentified")?.partyUuid,[m,p]=A.useState(c),S=I({partyListDTO:n,favoriteAccountUuids:u,onToggleFavorite:r(o=>{i(l=>l.includes(o)?l.filter(f=>f!==o):[...l,o])},"onToggleFavorite"),selfAccountUuid:c,currentAccountUuid:m,onSelectAccount:r(o=>{p(o)},"onSelectAccount"),languageCode:"nb",isLoading:!1,virtualized:!0});return a.jsx(g,{children:a.jsx(d,{globalMenu:t,accountSelector:S})})},"WithShortAccountList"),Ye=["Login","LoggedIn","MenuIsNavigation","CompanyAccount","DisabledAccountSelection","WithCustomBadge","Loading","LoadingDisabledAccountSelection","WithVirtualizationEnabled","WithShortAccountList"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({
    state: 'loggedOut'
  });
  return <RootProvider>
      <GlobalHeader {...header as GlobalHeaderProps} />
    </RootProvider>;
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => {
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });

  // Use the useAccountSelector hook to get account menu and loading state
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>('167536b5-f8ed-4c5a-8f48-0279507e53ae');
  const authorizedParties = getAuthorizedPartiesData(); // Fetch your authorized parties data from external source
  const selfAccountUuid = '167536b5-f8ed-4c5a-8f48-0279507e53ae';
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids(prev => prev.includes(uuid) ? prev.filter(id => id !== uuid) : [...prev, uuid]);
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false
  });
  return <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector} />
    </RootProvider>;
}`,...x.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => {
    const header = useGlobalHeader({
      state: 'loggedIn'
    });
    return <RootProvider>
        <GlobalHeader {...header as GlobalHeaderProps} />
      </RootProvider>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    const menuButton = doc.querySelector('#header-menu-root > button') as HTMLElement;
    const panel = doc.getElementById('header-menu-panel') as HTMLElement;
    expect(menuButton).not.toHaveAttribute('aria-haspopup');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(menuButton);
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'true'));
    expect(menuButton).toHaveAttribute('aria-controls', panel.id);
    expect(panel).not.toHaveAttribute('role');
    expect(panel).not.toHaveAttribute('aria-modal');
    const nav = within(panel).getByRole('navigation');
    expect(within(nav).getAllByRole('list').length).toBeGreaterThan(0);
    expect(within(nav).getAllByRole('listitem').length).toBeGreaterThan(0);
    expect(panel.querySelectorAll('[role="menu"], [role="menuitem"], [role="menuitemradio"], [role="radiogroup"], [aria-haspopup]')).toHaveLength(0);
    expect(within(nav).getByRole('link', {
      name: 'Innboks'
    })).toHaveAttribute('href');
    expect(within(nav).getByRole('link', {
      name: 'Din profil'
    })).toBeInTheDocument();
    expect(within(nav).queryByRole('link', {
      name: 'Språk/language'
    })).toBeNull();
    expect(within(nav).getByRole('button', {
      name: 'Språk/language'
    })).toBeInTheDocument();
    expect(menuButton).toHaveFocus();
    await userEvent.tab();
    expect(nav.contains(doc.activeElement)).toBe(true);
    await userEvent.click(within(nav).getByRole('button', {
      name: 'Språk/language'
    }));
    const current = await within(panel).findByRole('button', {
      name: 'Bokmål'
    });
    await waitFor(() => expect(panel.querySelector('[data-id]')).toHaveFocus());
    expect(within(panel).getByRole('heading', {
      name: 'Språk/language'
    })).toBeInTheDocument();
    expect(current).toHaveAttribute('aria-current', 'true');
    expect(within(panel).getByRole('button', {
      name: 'English'
    })).not.toHaveAttribute('aria-current');
    expect(within(panel).queryAllByRole('link')).toHaveLength(0);
    await userEvent.click(panel.querySelector('[data-id]') as HTMLElement);
    await waitFor(() => expect(within(panel).getByRole('button', {
      name: 'Språk/language'
    })).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(menuButton).toHaveFocus());
    const accountButton = within(canvasElement).getByRole('button', {
      name: /^Bytt aktør: \\S/
    });
    expect(accountButton).toHaveAttribute('aria-haspopup', 'dialog');
    expect(accountButton).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(accountButton);
    await waitFor(() => expect(accountButton).toHaveAttribute('aria-controls', 'header-account'));
    expect(doc.getElementById('header-account')?.tagName).toBe('DIALOG');
  }
}`,...B.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({
    currentAccountIndex: 5
  });
  return <RootProvider>
      <GlobalHeader {...header as GlobalHeaderProps} />
    </RootProvider>;
}`,...H.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({
    currentAccountIndex: 5
  });
  return <GlobalHeader {...header as GlobalHeaderProps} disableAccountSelection />;
}`,...U.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({});
  return <RootProvider>
      <GlobalHeader {...header as GlobalHeaderProps} badge={{
      label: 'Beta',
      color: 'person'
    }} />
    </RootProvider>;
}`,...w.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({
    state: 'loading'
  });
  return <RootProvider>
      <GlobalHeader {...header as GlobalHeaderProps} />
    </RootProvider>;
}`,...R.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`() => {
  const {
    globalMenu,
    accountSelector,
    onLoginClick,
    locale
  } = useGlobalHeader({
    state: 'loading'
  });
  return <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector as AccountSelectorProps} onLoginClick={onLoginClick} locale={locale} disableAccountSelection />
    </RootProvider>;
}`,...P.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => {
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const authorizedParties = getSyntheticAuthorizedPartiesData(1000);
  const selfAccountUuid = authorizedParties.find(p => p.type === 'Person' || p.type === 'SelfIdentified')?.partyUuid;
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(selfAccountUuid);
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids(prev => prev.includes(uuid) ? prev.filter(id => id !== uuid) : [...prev, uuid]);
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
    virtualized: true
  });
  return <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector} />
    </RootProvider>;
}`,...k.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`() => {
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const authorizedParties = getSyntheticAuthorizedPartiesData(2);
  const selfAccountUuid = authorizedParties.find(p => p.type === 'Person' || p.type === 'SelfIdentified')?.partyUuid;
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(selfAccountUuid);
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids(prev => prev.includes(uuid) ? prev.filter(id => id !== uuid) : [...prev, uuid]);
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
    virtualized: true
  });
  return <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector} />
    </RootProvider>;
}`,...F.parameters?.docs?.source}}};export{H as CompanyAccount,U as DisabledAccountSelection,R as Loading,P as LoadingDisabledAccountSelection,x as LoggedIn,y as Login,B as MenuIsNavigation,w as WithCustomBadge,F as WithShortAccountList,k as WithVirtualizationEnabled,Ye as __namedExportsOrder,Ke as default};
