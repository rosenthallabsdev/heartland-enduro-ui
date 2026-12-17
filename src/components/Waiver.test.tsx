import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Waiver } from "./Waiver";

function WaiverHarness({
  onSubmit,
  isMinor = false,
}: {
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  isMinor?: boolean;
}) {
  const [signature, setSignature] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [accepted, setAccepted] = useState(false);

  return (
    <form onSubmit={onSubmit}>
      <Waiver
        riderName="Alex Rider"
        isMinor={isMinor}
        text={
          isMinor
            ? "Minor waiver text from the API."
            : "Adult waiver text from the API."
        }
        guardianName={guardianName}
        signature={signature}
        accepted={accepted}
        onGuardianNameChange={setGuardianName}
        onSignatureChange={setSignature}
        onAcceptedChange={setAccepted}
      />
      <button type="submit">Submit waiver</button>
    </form>
  );
}

describe("Waiver", () => {
  afterEach(cleanup);

  it("allows submission when the signature matches and waiver is accepted", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) =>
      event.preventDefault(),
    );

    render(<WaiverHarness onSubmit={onSubmit} />);

    expect(screen.getByText("Adult waiver text from the API.")).toBeInTheDocument();
    await user.type(screen.getByLabelText("Typed signature"), " alex rider ");
    await user.click(
      screen.getByRole("checkbox", {
        name: "I have read and agree to this waiver.",
      }),
    );
    await user.click(screen.getByRole("button", { name: "Submit waiver" }));

    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("blocks submission when the typed signature does not match", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) =>
      event.preventDefault(),
    );

    render(<WaiverHarness onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText("Typed signature"), "Wrong Name");
    await user.click(
      screen.getByRole("checkbox", {
        name: "I have read and agree to this waiver.",
      }),
    );
    await user.click(screen.getByRole("button", { name: "Submit waiver" }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Typed signature")).toBeInvalid();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Typed signature must match",
    );
  });

  it("uses a minor waiver and validates the guardian signature", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) =>
      event.preventDefault(),
    );

    render(<WaiverHarness onSubmit={onSubmit} isMinor />);

    expect(screen.getByText("Minor participation waiver")).toBeInTheDocument();
    expect(screen.getByText("Minor waiver text from the API.")).toBeInTheDocument();
    await user.type(
      screen.getByLabelText("Parent or guardian name"),
      "Jamie Rider",
    );
    await user.type(
      screen.getByLabelText("Parent or guardian typed signature"),
      "Jamie Rider",
    );
    await user.click(
      screen.getByRole("checkbox", {
        name: "I am the parent or legal guardian of this minor and agree to this waiver.",
      }),
    );
    await user.click(screen.getByRole("button", { name: "Submit waiver" }));

    expect(onSubmit).toHaveBeenCalledOnce();
  });
});
