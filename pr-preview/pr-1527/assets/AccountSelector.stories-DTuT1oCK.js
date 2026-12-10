var F=Object.defineProperty;var n=(t,o)=>F(t,"name",{value:o,configurable:!0});import{a8 as r,x as b,ab as R}from"./iframe-DVBLGhVg.js";import{A as i}from"./AccountSelector-Haxjm4d-.js";import{b as B,S as q,u as _}from"./useAccountSelectorDemo-X8JdPHFx.js";import{u as L,g as P}from"./accountDataFetchers-CX025ldy.js";import{u as j}from"./useGlobalHeader-Pa1RCj3G.js";import"./preload-helper-Cc2_yIPf.js";import"./SearchField-dBcogpKr.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CuAP_JV3.js";import"./MenuListItem-Bwr8fGhS.js";import"./MenuListDivider-CUktSJI9.js";import"./MenuItem-DDukmFaA.js";import"./CheckboxUncheckedIcon-DYkBJe5J.js";import"./RadioUncheckedIcon-DDrMsK2Y.js";import"./ItemMedia-DxVxd9HS.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./ItemLabel-BBf_cMg6.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ItemControls-1-bXc3d7.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./ChevronRight-BT-5UNSI.js";import"./FieldBase-oBa-b773.js";import"./Typography-CtIZlnsm.js";import"./Field-DyMYvhMQ.js";import"./Label-87-EbtfX.js";import"./Input-B8Ap1BuG.js";import"./useMenu-SbZoRi0y.js";import"./InformationSquare-hjlxqx6M.js";import"./Switch-frN7mjN7.js";import"./AccountMenu-CYFGQLTF.js";import"./useIsDesktop-Cz1w8BWm.js";import"./name-Dr5DH52l.js";import"./HeartFill-DJL75Ufq.js";import"./Heart-BGpDXm4V.js";import"./useLocale-CmGVRc7u.js";import"./localeSwitcher-un4OfFM0.js";import"./InboxFill-b67XDziU.js";import"./PersonCircle-DemBQfVL.js";import"./MenuGrid-BwtVBzEj.js";import"./Buildings2-owkS-ly3.js";import"./Bell-D14_Cs2t.js";import"./Bookmark-CrIzr0Tq.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-B1Klpiu_.js";import"./Trash-B5cFuamu.js";import"./useAccountMenu-D2JulWLE.js";const{expect:e,userEvent:T,waitFor:E,within:N}=__STORYBOOK_MODULE_TEST__,Le={title:"Layout/AccountSelector",component:i,tags:["autodocs"],parameters:{layout:"fullscreen"},args:{accountMenu:void 0,loading:!1},argTypes:{accountMenu:{control:"object"},loading:{control:"boolean"}}},m=n(()=>{const t=j({}).accountSelector;return r.jsx(b,{children:r.jsx(i,{...t})})},"WithAccounts"),g=n(t=>r.jsx(b,{children:r.jsx(i,{...t,accountMenu:{items:[],groups:{},currentAccount:void 0}})}),"NoAccounts"),h=n(t=>r.jsx(b,{children:r.jsx(i,{...t,accountMenu:{items:[],groups:{},currentAccount:void 0},loading:!0})}),"Loading"),D=n(({parties:t})=>{const o=_(t);return r.jsx(b,{languageCode:"nb",children:r.jsx(i,{...o})})},"AccountSelectorDemo"),s=n(()=>{const[t,o]=R.useState([]),[S,w]=R.useState(!1),[u,l]=R.useState(q),x=P(),U=L({partyListDTO:x,favoriteAccountUuids:t,onToggleFavorite:n(a=>{o(c=>c.includes(a)?c.filter(d=>d!==a):[...c,a])},"onToggleFavorite"),selfAccountUuid:q,currentAccountUuid:u,onSelectAccount:n(a=>{l(a)},"onSelectAccount"),languageCode:"nb",isLoading:!1,showDeletedUnits:S,onShowDeletedUnitsChange:n(a=>{w(a)},"onShowDeletedUnitsChange")});return r.jsx(b,{languageCode:"nb",children:r.jsx(i,{...U})})},"UsingUseAccountHook"),A=n(()=>r.jsx(D,{parties:B(3)}),"ThreeAccounts"),f=n(()=>r.jsx(D,{parties:B(4,1)}),"FourAccountsOneDeleted"),v=n(()=>r.jsx(D,{parties:B(6,3)}),"SixAccountsThreeDeleted"),y=n(()=>r.jsx(D,{parties:B(10)}),"TenAccountsNoneDeleted"),p={parameters:{screenshot:{skip:!0}},render:n(()=>r.jsx(s,{}),"render"),play:n(async({canvasElement:t})=>{const o=N(t);e(t.querySelectorAll('[role="menu"], [role="menuitem"]')).toHaveLength(0),e(o.getByRole("heading",{level:2})).toBeInTheDocument();const S=o.getAllByRole("heading",{level:3});e(S.length).toBeGreaterThan(0);for(const c of S){const d=c.nextElementSibling;e(d).toHaveAttribute("role","list"),e(d).toHaveAccessibleName(c.textContent??""),e(N(d).getAllByRole("listitem").length).toBeGreaterThan(0)}const w=[...t.querySelectorAll("[data-id]")];e(w.length).toBeGreaterThan(0);for(const c of w)e(c.tagName).toBe("BUTTON");e(t.querySelectorAll("button button")).toHaveLength(0),e(t.querySelector('[aria-current="true"]')).toBeInTheDocument();const u=o.getAllByRole("button",{name:/legg til i favoritt/i})[0],l=u.closest("li")?.querySelector("[data-id]");e(u).toHaveAccessibleName(e.stringContaining(`: ${l.getAttribute("aria-label")}`)),e(l).toHaveAccessibleDescription(e.stringMatching(/\S/));const x=l.getAttribute("aria-label");await T.click(u),await E(()=>e(document.activeElement).toHaveAccessibleName(e.stringMatching(new RegExp(`^Fjern fra favoritter: ${x}$`)))),await T.keyboard("{Enter}"),await E(()=>e(document.activeElement).toHaveAccessibleName(e.stringMatching(new RegExp(`^Legg til i favoritter: ${x}$`))));const H=t.querySelector('[aria-current="true"]')?.getAttribute("aria-label"),U=o.queryAllByRole("button",{name:/fjern fr[aå] favoritt/i}).length;await T.click(o.getAllByRole("button",{name:/legg til i favoritt/i})[0]),await o.findAllByRole("button",{name:/fjern fr[aå] favoritt/i}),e(o.getAllByRole("button",{name:/fjern fr[aå] favoritt/i}).length).toBeGreaterThan(U),e(t.querySelector('[aria-current="true"]')?.getAttribute("aria-label")).toBe(H);const a=o.getByRole("status");e(a).toBeEmptyDOMElement(),e(a).toHaveAttribute("role","status"),await T.type(o.getByRole("searchbox"),"a"),await E(()=>e(a).toHaveTextContent(/^\d+ treff$/),{timeout:2500}),e(o.getAllByRole("status")).toHaveLength(1),e(o.queryAllByRole("heading",{level:3})).toHaveLength(0)},"play")};m.__docgenInfo={description:"",methods:[],displayName:"WithAccounts"};g.__docgenInfo={description:"",methods:[],displayName:"NoAccounts",props:{accountMenu:{required:!0,tsType:{name:"AccountMenuProps"},description:""},className:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},showDeletedUnits:{required:!1,tsType:{name:"boolean"},description:"The external value of the include deleted accounts switch"},onShowDeletedUnitsChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(newValue: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"newValue"}],return:{name:"void"}}},description:"Function to handle changes to the include deleted accounts switch"},isFullScreen:{required:!1,tsType:{name:"boolean"},description:"Show in fullscreen"},accountCount:{required:!1,tsType:{name:"number"},description:`Total number of accounts the user has, including deleted ones. Used to
decide whether to show the search field, so the decision stays stable when
the user toggles deleted accounts on/off (toggling only changes how many
accounts are currently listed, not how many the user actually has).
Falls back to the number of currently listed accounts when not provided.`}}};h.__docgenInfo={description:"",methods:[],displayName:"Loading",props:{accountMenu:{required:!0,tsType:{name:"AccountMenuProps"},description:""},className:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},showDeletedUnits:{required:!1,tsType:{name:"boolean"},description:"The external value of the include deleted accounts switch"},onShowDeletedUnitsChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(newValue: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"newValue"}],return:{name:"void"}}},description:"Function to handle changes to the include deleted accounts switch"},isFullScreen:{required:!1,tsType:{name:"boolean"},description:"Show in fullscreen"},accountCount:{required:!1,tsType:{name:"number"},description:`Total number of accounts the user has, including deleted ones. Used to
decide whether to show the search field, so the decision stays stable when
the user toggles deleted accounts on/off (toggling only changes how many
accounts are currently listed, not how many the user actually has).
Falls back to the number of currently listed accounts when not provided.`}}};s.__docgenInfo={description:"",methods:[],displayName:"UsingUseAccountHook"};A.__docgenInfo={description:"",methods:[],displayName:"ThreeAccounts"};f.__docgenInfo={description:"",methods:[],displayName:"FourAccountsOneDeleted"};v.__docgenInfo={description:"",methods:[],displayName:"SixAccountsThreeDeleted"};y.__docgenInfo={description:"",methods:[],displayName:"TenAccountsNoneDeleted"};const Pe=["WithAccounts","NoAccounts","Loading","UsingUseAccountHook","ThreeAccounts","FourAccountsOneDeleted","SixAccountsThreeDeleted","TenAccountsNoneDeleted","ListOfAccounts"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const accountSelector = useGlobalHeader({}).accountSelector as AccountSelectorProps;
  return <RootProvider>
      <AccountSelector {...accountSelector} />
    </RootProvider>;
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args: AccountSelectorProps) => {
  return <RootProvider>
      <AccountSelector {...args} accountMenu={{
      items: [],
      groups: {},
      currentAccount: undefined
    }} />
    </RootProvider>;
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(args: AccountSelectorProps) => {
  return <RootProvider>
      <AccountSelector {...args} accountMenu={{
      items: [],
      groups: {},
      currentAccount: undefined
    }} loading />
    </RootProvider>;
}`,...h.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const [showDeletedAccounts, setShowDeletedAccounts] = useState(false);
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(SELF_PARTY_UUID);
  const authorizedParties = getAuthorizedPartiesData();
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
      <AccountSelector {...accountSelector} />
    </RootProvider>;
}`,...s.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:"() => <AccountSelectorDemo parties={buildAuthorizedParties(3)} />",...A.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:"() => <AccountSelectorDemo parties={buildAuthorizedParties(4, 1)} />",...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:"() => <AccountSelectorDemo parties={buildAuthorizedParties(6, 3)} />",...v.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:"() => <AccountSelectorDemo parties={buildAuthorizedParties(10)} />",...y.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <UsingUseAccountHook />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    expect(canvasElement.querySelectorAll('[role="menu"], [role="menuitem"]')).toHaveLength(0);
    expect(canvas.getByRole('heading', {
      level: 2
    })).toBeInTheDocument();
    const groupHeadings = canvas.getAllByRole('heading', {
      level: 3
    });
    expect(groupHeadings.length).toBeGreaterThan(0);
    for (const heading of groupHeadings) {
      const list = heading.nextElementSibling as HTMLElement;
      expect(list).toHaveAttribute('role', 'list');
      expect(list).toHaveAccessibleName(heading.textContent ?? '');
      expect(within(list).getAllByRole('listitem').length).toBeGreaterThan(0);
    }
    const accounts = [...canvasElement.querySelectorAll('[data-id]')];
    expect(accounts.length).toBeGreaterThan(0);
    for (const account of accounts) {
      expect(account.tagName).toBe('BUTTON');
    }
    expect(canvasElement.querySelectorAll('button button')).toHaveLength(0);
    expect(canvasElement.querySelector('[aria-current="true"]')).toBeInTheDocument();
    const firstFavourite = canvas.getAllByRole('button', {
      name: /legg til i favoritt/i
    })[0];
    const itsAccount = firstFavourite.closest('li')?.querySelector('[data-id]') as HTMLElement;
    expect(firstFavourite).toHaveAccessibleName(expect.stringContaining(\`: \${itsAccount.getAttribute('aria-label')}\`));
    expect(itsAccount).toHaveAccessibleDescription(expect.stringMatching(/\\S/));
    const accountName = itsAccount.getAttribute('aria-label') as string;
    await userEvent.click(firstFavourite);
    await waitFor(() => expect(document.activeElement).toHaveAccessibleName(expect.stringMatching(new RegExp(\`^Fjern fra favoritter: \${accountName}$\`))));
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(document.activeElement).toHaveAccessibleName(expect.stringMatching(new RegExp(\`^Legg til i favoritter: \${accountName}$\`))));
    const currentBefore = canvasElement.querySelector('[aria-current="true"]')?.getAttribute('aria-label');
    const favouritesBefore = canvas.queryAllByRole('button', {
      name: /fjern fr[aå] favoritt/i
    }).length;
    await userEvent.click(canvas.getAllByRole('button', {
      name: /legg til i favoritt/i
    })[0]);
    await canvas.findAllByRole('button', {
      name: /fjern fr[aå] favoritt/i
    });
    expect(canvas.getAllByRole('button', {
      name: /fjern fr[aå] favoritt/i
    }).length).toBeGreaterThan(favouritesBefore);
    expect(canvasElement.querySelector('[aria-current="true"]')?.getAttribute('aria-label')).toBe(currentBefore);
    const status = canvas.getByRole('status');
    expect(status).toBeEmptyDOMElement();
    expect(status).toHaveAttribute('role', 'status');
    await userEvent.type(canvas.getByRole('searchbox'), 'a');
    await waitFor(() => expect(status).toHaveTextContent(/^\\d+ treff$/), {
      timeout: 2500
    });
    expect(canvas.getAllByRole('status')).toHaveLength(1);
    expect(canvas.queryAllByRole('heading', {
      level: 3
    })).toHaveLength(0);
  }
}`,...p.parameters?.docs?.source},description:{story:"The accounts are a plain list: headings for the groups, and two buttons per account.",...p.parameters?.docs?.description}}};export{f as FourAccountsOneDeleted,p as ListOfAccounts,h as Loading,g as NoAccounts,v as SixAccountsThreeDeleted,y as TenAccountsNoneDeleted,A as ThreeAccounts,s as UsingUseAccountHook,m as WithAccounts,Pe as __namedExportsOrder,Le as default};
