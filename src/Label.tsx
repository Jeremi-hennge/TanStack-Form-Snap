import * as React from "react";
import { useFormField } from "./Form";

export const Label = React.forwardRef<
	HTMLLabelElement,
	React.ComponentPropsWithoutRef<"label">
>(({ children, ...props }, ref) => {
	const { controlId, invalid } = useFormField();

	return (
		<label
			{...props}
			ref={ref}
			htmlFor={controlId}
			data-invalid={invalid ? "" : undefined}
		>
			{children}
		</label>
	);
});
Label.displayName = "Form.Label";
