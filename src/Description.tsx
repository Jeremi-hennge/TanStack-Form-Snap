import * as React from "react";
import { useFieldPart } from "./Form";

export const Description = React.forwardRef<
	HTMLParagraphElement,
	React.ComponentPropsWithoutRef<"p">
>(({ id, ...props }, ref) => {
	const descriptionId = useFieldPart("description", id);

	return <p {...props} ref={ref} id={descriptionId} />;
});
Description.displayName = "Form.Description";
