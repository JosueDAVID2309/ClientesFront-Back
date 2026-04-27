import { Field } from "@/components/ui/field";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input"


function capitalizeEachWord(text: string): string {
    if (!text) return "";
    return text
        .trim()
        .replace(/\b\w/g, char => char.toUpperCase());
}

type FieldInputProps = {
  field: string;
  type: string;
  val?: string;
};

export function FieldInput({ field, type, val }: FieldInputProps) {
  const id = field.trim().toLowerCase();

  return (
      <Field>
        <Label htmlFor={id}>
        {capitalizeEachWord(field)}
      </Label>
      <Input
        id={id}
        name={field.trim()}
        type={type}
        defaultValue={val}
        required
      />
      </Field>
  );
}


type FieldSelectProps = {
  field: string;
  options: (string | null)[];
  val?: string;
};

export function FieldSelect({ field, options, val }: FieldSelectProps) {
  const id = field.trim().toLowerCase();

  return (
    <Field>
      <Label htmlFor={id}>
        {capitalizeEachWord(field)}
      </Label>

      <select
        id={id}
        name={field.trim()}
        defaultValue={val}
        className="w-full border rounded-md p-2"
      >
        {options.map((opt) => (
          <option key={opt} value={opt == null ? "" : opt}>
            {opt}
          </option>
        ))}
      </select>
    </Field>
  );
}