import * as React from "react";
import { FieldErrors, type FieldErrorsProps } from "./FieldErrors";

export const Message = React.forwardRef<HTMLDivElement, FieldErrorsProps>(
	(props, ref) => <FieldErrors {...props} ref={ref} />,
);
Message.displayName = "Form.Message";
