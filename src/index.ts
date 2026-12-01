import { Control } from "./Control";
import { Field, Root, useFormField } from "./Form";
import { Description } from "./Description";
import { FieldErrors } from "./FieldErrors";
import { Fieldset } from "./Fieldset";
import { Label } from "./Label";
import { Legend } from "./Legend";
import { Message } from "./Message";

export {
	Control,
	Description,
	Field,
	FieldErrors,
	Fieldset,
	Label,
	Legend,
	Message,
	Root,
	useFormField,
};

export type { ControlProps } from "./Control";
export type { FieldProps, RootProps } from "./Form";
export type { FieldErrorsProps, FieldErrorsRenderProps } from "./FieldErrors";

// Export everything as a unified namespace, just like Formsnap or Radix
export const Form = {
	Root,
	Field,
	Control,
	Label,
	Description,
	FieldErrors,
	Message,
	Fieldset,
	Legend,
	useFormField,
};
