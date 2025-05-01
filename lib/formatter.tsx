import { JSX } from "react";

export const renderErrorList = (
  errors: string[] | Record<string, string[]> | undefined,
): JSX.Element | string => {
  if (!errors || (Array.isArray(errors) && errors.length === 0)) {
    return "Error";
  }

  const lines: string[] = Array.isArray(errors)
    ? errors
    : Object.entries(errors).flatMap(([field, messages]) =>
        messages.map((msg) => `${capitalize(field)} ${msg}`),
      );

  if (lines.length === 0) return "Error";

  return (
    <div className="space-y-1">
      {lines.map((line, idx) => (
        <p key={idx} className="text-sm leading-tight text-white">
          • {line}
        </p>
      ))}
    </div>
  );
};

const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);
