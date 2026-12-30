import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./GlobalMenuButton-BJ9xOsEJ.js";var r,i,a,o,s,c,l,u;function d(){return(d=e((()=>{t(),{expect:r,within:i}=__STORYBOOK_MODULE_TEST__,a={title:`Layout/GlobalMenuButton`,component:n,tags:[`autodocs`],parameters:{layout:`centered`},args:{}},o={args:{}},s={args:{expanded:!0}},c={args:{badge:{variant:`base`,color:`alert`,label:`2`}}},l={globals:{viewport:{value:`mobile1`}},parameters:{screenshot:{skip:!0}},play:async({canvasElement:e})=>{let t=i(e),n=t.getByText(`Meny`);await r(n.getBoundingClientRect().width).toBeLessThanOrEqual(1),await r(t.getByRole(`button`,{name:`Meny`})).toBeInTheDocument()}},u=[`Closed`,`Open`,`WithBadge`,`NarrowScreen`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    badge: {
      variant: 'base',
      color: 'alert',
      label: '2'
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
  // storycap captures after the viewport has been reset, so a baseline here would
  // show the desktop rendering. The play function is the regression guard instead.
  parameters: {
    screenshot: {
      skip: true
    }
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);

    // Below 479px the label is visually hidden, so this asserts we are actually
    // exercising the narrow-screen branch and not passing vacuously at desktop width.
    const label = canvas.getByText('Meny');
    await expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(1);

    // The button must still have an accessible name while the label is hidden.
    await expect(canvas.getByRole('button', {
      name: 'Meny'
    })).toBeInTheDocument();
  }
}`,...l.parameters?.docs?.source}}}})))()}d();export{o as Closed,l as NarrowScreen,s as Open,c as WithBadge,u as __namedExportsOrder,a as default};