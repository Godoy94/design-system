import type { Decorator, Preview } from "@storybook/react-vite";
import "../src/styles.css";

const withTheme: Decorator = (Story, context) => {
  document.documentElement.classList.toggle("dark", context.globals.theme === "dark");
  return <Story />;
};

const preview: Preview = {
  decorators: [withTheme],
  initialGlobals: {
    theme: "light",
  },
  globalTypes: {
    theme: {
      description: "Tema claro ou escuro",
      toolbar: {
        title: "Tema",
        icon: "circlehollow",
        items: [
          { value: "light", icon: "sun", title: "Claro" },
          { value: "dark", icon: "moon", title: "Escuro" },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: "padded",
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: ["Overview", "Components"],
      },
    },
    controls: { expanded: true },
  },
};

export default preview;
