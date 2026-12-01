import * as React from "react";
import { useFormField } from "./Form";

export const Fieldset = React.forwardRef<
	HTMLFieldSetElement,
	React.ComponentPropsWithoutRef<"fieldset">
>(({ children, "aria-describedby": describedByProp, ...props }, ref) => {
	const { describedBy, invalid } = useFormField();

	return (
		<fieldset
			{...props}
			ref={ref}
			aria-describedby={[describedBy, describedByProp].filter(Boolean).join(" ") || undefined}
			aria-invalid={invalid ? true : undefined}
			data-invalid={invalid ? "" : undefined}
		>
			{children}
		</fieldset>
	);
});
Fieldset.displayName = "Form.Fieldset";
