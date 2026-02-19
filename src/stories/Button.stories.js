import { fn } from "storybook/test";

import { Button } from "./Button";

export default {
  title: "atom/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    backgroundColor: { control: "color" },
    // we can give name at component level, common label for all button
    // label: {
    //   control: "text",//controls give interactivity to story
    //   defaultValue: "Button",
    // }
  },
  args: { onClick: fn() },
};

export const Primary = {
  args: {
    primary: true,
    label: "Button", //story level name for button
  },
};

export const Secondary = {
  args: {
    label: "Button", //story level name for button
  },
};

export const Large = {
  args: {
    size: "large",
    label: "Button", //story level name for button
  },
};

export const Small = {
  args: {
    size: "small",
    label: "Button", //story level name for button
  },
};
