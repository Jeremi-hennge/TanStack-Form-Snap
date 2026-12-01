import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { useFieldContext, useFormField } from "./Form";

type NativeControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

type ChildProps = React.InputHTMLAttributes<HTMLInputElement> & {
	"data-invalid"?: "";
	"data-validating"?: "";
};

export type ControlProps = Omit<
	React.ComponentPropsWithoutRef<typeof Slot>,
	"children" | "name" | "aria-invalid"
> & {
	children: React.ReactElement<ChildProps>;
	/** Set to false to bind a custom control through the TanStack field API. */
	bind?: boolean;
};

export const Control = React.forwardRef<HTMLElement, ControlProps>(
	(
		{ bind = true, children, id, onBlur, onChange, "aria-describedby": describedByProp, ...props },
		ref,
	) => {
		const { field } = useFieldContext();
		const { name, controlId, describedBy, value, invalid, isValidating } = useFormField();
		const radioId = React.useId();
		const inputType = children.type === "input" ? children.props.type : undefined;
		const isRadio = inputType === "radio";
		const isNative =
			children.type === "input" || children.type === "textarea" || children.type === "select";
		const autoBind = bind && isNative && inputType !== "file";
		const isMultipleSelect = children.type === "select" && children.props.multiple === true;
		const descriptionIds = [describedBy, describedByProp, children.props["aria-describedby"]]
			.filter(Boolean)
			.join(" ");
		const idForControl = isRadio
			? id ?? children.props.id ?? `${controlId}-${radioId}`
			: controlId;

		const control = React.cloneElement(children, {
			id: idForControl,
			name,
			"aria-invalid": invalid || undefined,
			"aria-describedby": descriptionIds || undefined,
			"data-invalid": invalid ? "" : undefined,
			"data-validating": isValidating ? "" : undefined,
			...(autoBind && getValueProps(value, children.props.value, inputType, isMultipleSelect)),
		});

		return (
			<Slot
				{...props}
				ref={ref}
				onBlur={(event) => {
					onBlur?.(event);
					if (autoBind && !event.defaultPrevented) field.handleBlur();
				}}
				onChange={(event) => {
					onChange?.(event);
					if (autoBind && !event.defaultPrevented) {
						field.handleChange(readValue(event.currentTarget as NativeControl, inputType));
					}
				}}
			>
				{control}
			</Slot>
		);
	},
);
Control.displayName = "Form.Control";

function getValueProps(
	value: unknown,
	optionValue: ChildProps["value"],
	inputType: string | undefined,
	isMultipleSelect: boolean,
): ChildProps {
	if (inputType === "radio") {
		return {
			checked: typeof value === "string" && value === String(optionValue ?? "on"),
			defaultChecked: undefined,
		};
	}
	if (inputType === "checkbox") {
		return { checked: value === true, defaultChecked: undefined };
	}

	if (isMultipleSelect) {
		return { value: Array.isArray(value) ? value.map(String) : [], defaultValue: undefined };
	}
	return {
		value: typeof value === "number" || typeof value === "string" ? value : "",
		defaultValue: undefined,
	};
}

function readValue(control: NativeControl, inputType?: string) {
	if (control instanceof HTMLInputElement) {
		switch (inputType) {
			case "checkbox":
				return control.checked;
			case "number":
			case "range":
				return Number.isNaN(control.valueAsNumber) ? undefined : control.valueAsNumber;
		}
	}
	if (control instanceof HTMLSelectElement && control.multiple) {
		return Array.from(control.selectedOptions, (option) => option.value);
	}
	return control.value;
}
