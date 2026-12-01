import * as React from "react";
import { useFieldPart, useFormField } from "./Form";

export type FieldErrorsRenderProps = {
	errors: readonly unknown[];
	message: string | undefined;
	messages: string[];
};

export type FieldErrorsProps = Omit<
	React.ComponentPropsWithoutRef<"div">,
	"children"
> & {
	children?: React.ReactNode | ((props: FieldErrorsRenderProps) => React.ReactNode);
};

export const FieldErrors = React.forwardRef<HTMLDivElement, FieldErrorsProps>(
	({ children, id, ...props }, ref) => {
		const { errors, invalid } = useFormField();
		const messageId = useFieldPart("message", id);

		if (!invalid) return null;

		const messages = [...new Set(errors.flatMap(getErrorMessages))];
		const content =
			typeof children === "function"
				? children({ errors, message: messages[0], messages })
				: children ?? messages.map((message) => <div key={message}>{message}</div>);

		return <div {...props} ref={ref} id={messageId} role="alert" data-invalid="">{content}</div>;
	},
);
FieldErrors.displayName = "Form.FieldErrors";

function getErrorMessages(error: unknown): string[] {
	if (typeof error === "string") return error ? [error] : [];
	if (Array.isArray(error)) return error.flatMap(getErrorMessages);
	if (error && typeof error === "object" && "message" in error) {
		return getErrorMessages(error.message);
	}
	return [];
}
