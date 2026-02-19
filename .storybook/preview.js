// import { themes, ensure } from "storybook/theming";
/** @type { import('@storybook/react-vite').Preview } */

const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    tags: ["autodocs"],

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
    toc: {
      contentsSelector: ".sbdocs-content",
      headingSelector: "h1, h2, h3",
      ignoreSelector: "#primary",
      title: "Table of Contents",
      disable: false,
      unsafeTocbotOptions: {
        orderedList: false,
      },
    },
    // docs: {
    //   theme: ensure(themes.dark), // The replacement theme to use
    // },
  },
};

export default preview;
