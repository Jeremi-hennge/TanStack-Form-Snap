import * as React from "react";
import { useFormField } from "./Form";

export const Legend = React.forwardRef<
	HTMLLegendElement,
	React.ComponentPropsWithoutRef<"legend">
>(({ children, ...props }, ref) => {
	const { invalid } = useFormField();

	return (
		<legend {...props} ref={ref} data-invalid={invalid ? "" : undefined}>
			{children}
		</legend>
	);
});
Legend.displayName = "Form.Legend";
