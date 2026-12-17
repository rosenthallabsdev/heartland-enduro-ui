import { useEffect, useRef } from "react";

type WaiverProps = {
  riderName: string;
  isMinor?: boolean;
  text: string;
  guardianName?: string;
  signature: string;
  accepted: boolean;
  onGuardianNameChange?: (guardianName: string) => void;
  onSignatureChange: (signature: string) => void;
  onAcceptedChange: (accepted: boolean) => void;
};

function normalize(value: string) {
  return value.trim().toLocaleLowerCase();
}

export function Waiver({
  riderName,
  isMinor = false,
  text,
  guardianName = "",
  signature,
  accepted,
  onGuardianNameChange,
  onSignatureChange,
  onAcceptedChange,
}: WaiverProps) {
  const signatureInputRef = useRef<HTMLInputElement>(null);
  const signerName = isMinor ? guardianName : riderName;
  const signatureMismatch =
    signature.trim().length > 0 &&
    normalize(signature) !== normalize(signerName);

  useEffect(() => {
    signatureInputRef.current?.setCustomValidity(
      signatureMismatch
        ? isMinor
          ? "Typed signature must match the parent or guardian's name."
          : "Typed signature must match the rider's name."
        : "",
    );
  }, [isMinor, signatureMismatch]);

  return (
    <fieldset className="mt-8 rounded-2xl border border-slate-200 p-5 dark:border-slate-700">
      <legend className="px-2 text-base font-black text-slate-950 dark:text-white">
        {isMinor ? "Minor participation waiver" : "Participation waiver"}
      </legend>
      <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
        {text}
      </p>
      {isMinor && (
        <label className="mt-5 grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          Parent or guardian name
          <input
            required
            value={guardianName}
            onChange={(event) =>
              onGuardianNameChange?.(event.target.value)
            }
            className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            placeholder="Type the parent or guardian's full name"
          />
        </label>
      )}
      <label className="mt-5 grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
        {isMinor
          ? "Parent or guardian typed signature"
          : "Typed signature"}
        <input
          ref={signatureInputRef}
          required
          value={signature}
          onChange={(event) => onSignatureChange(event.target.value)}
          aria-invalid={signatureMismatch}
          aria-describedby={signatureMismatch ? "waiver-signature-error" : undefined}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          placeholder="Type your full name"
        />
      </label>
      {signatureMismatch && (
        <p
          id="waiver-signature-error"
          role="alert"
          className="mt-2 text-sm text-red-600 dark:text-red-400"
        >
          {isMinor
            ? "Typed signature must match the parent or guardian's name."
            : "Typed signature must match the rider's name."}
        </p>
      )}
      <label className="mt-5 flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
        <input
          required
          type="checkbox"
          checked={accepted}
          onChange={(event) => onAcceptedChange(event.target.checked)}
          className="mt-1 size-4 accent-emerald-500"
        />
        {isMinor
          ? "I am the parent or legal guardian of this minor and agree to this waiver."
          : "I have read and agree to this waiver."}
      </label>
    </fieldset>
  );
}
