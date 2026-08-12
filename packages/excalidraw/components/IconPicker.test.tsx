import { KEYS } from "@excalidraw/common";

import { Excalidraw } from "../index";
import { Keyboard, UI } from "../tests/helpers/ui";
import { act, fireEvent, render, waitFor } from "../tests/test-utils";

describe("IconPicker", () => {
  beforeEach(() => {
    (global as any).ResizeObserver =
      (global as any).ResizeObserver ||
      class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
  });

  const openStartArrowheadPicker = async () => {
    await render(<Excalidraw handleKeyboardGlobally={true} />);

    UI.clickTool("arrow");

    const trigger = document.querySelector(
      "[aria-label='arrowhead_start']",
    ) as HTMLButtonElement;
    expect(trigger).not.toBeNull();

    act(() => {
      trigger.click();
    });

    await waitFor(() => {
      expect(document.querySelector(".picker")).not.toBeNull();
    });

    return document.querySelector(".picker")!;
  };

  it("should open the icon picker for arrowheads", async () => {
    await openStartArrowheadPicker();
  });

  it("should change arrowhead when clicking an option", async () => {
    await openStartArrowheadPicker();

    const arrowOption = document.querySelector(
      "[aria-label='Arrow']",
    ) as HTMLButtonElement;
    expect(arrowOption).not.toBeNull();

    act(() => {
      arrowOption.click();
    });

    expect(window.h.state.currentItemStartArrowhead).toBe("arrow");
  });

  it("should change arrowhead via keybinding when picker is open", async () => {
    const picker = await openStartArrowheadPicker();

    act(() => {
      fireEvent.keyDown(picker, { key: "w" });
    });

    expect(window.h.state.currentItemStartArrowhead).toBe("arrow");
  });

  it("should close the picker on escape", async () => {
    const picker = await openStartArrowheadPicker();

    act(() => {
      Keyboard.keyDown(KEYS.ESCAPE, picker);
    });

    await waitFor(() => {
      expect(document.querySelector(".picker")).toBeNull();
    });
  });
});
