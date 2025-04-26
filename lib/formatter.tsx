import { JSX } from "react";

export const renderErrorList = (errors: string[]): JSX.Element => (
  <div className="space-y-1">
    {errors.map((line, idx) => (
      <p key={idx} className="text-sm leading-tight text-white">
        • {line}
      </p>
    ))}
  </div>
);
