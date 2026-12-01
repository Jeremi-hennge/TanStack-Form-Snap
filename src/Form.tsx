import * as React from "react";
import { useStore, type AnyFieldApi } from "@tanstack/react-form";

export type RootProps = React.ComponentPropsWithoutRef<"form"> & {
	form: { handleSubmit: () => Promise<unknown> };
};

export const Root = React.forwardRef<HTMLFormElement, RootProps>(
	({ form, onSubmit, ...props }, ref) => (
		<form
			noValidate
			{...props}
			ref={ref}
			onSubmit={(event) => {
				onSubmit?.(event);
				if (event.defaultPrevented) return;

				event.preventDefault();
				void form.handleSubmit();
			}}
		/>
	),
);
Root.displayName = "Form.Root";

type FieldPart = "description" | "message";
type FieldParts = Record<FieldPart, string[]>;

type FieldContextValue = {
	field: AnyFieldApi;
	controlId: string;
	parts: FieldParts;
	registerPart: (part: FieldPart, id: string) => () => void;
};

const FieldContext = React.createContext<FieldContextValue | null>(null);

export type FieldProps = {
	field: AnyFieldApi;
	id?: string;
	children: React.ReactNode;
};

export function Field({ field, id, children }: FieldProps) {
	const reactId = React.useId();
	const controlId = id ?? `tanstack-form-snap-${reactId}`;
	const [parts, setParts] = React.useState<FieldParts>({
		description: [],
		message: [],
	});

	const registerPart = React.useCallback((part: FieldPart, partId: string) => {
		setParts((current) => ({ ...current, [part]: [...current[part], partId] }));
		return () => {
			setParts((current) => ({
				...current,
				[part]: current[part].filter((id) => id !== partId),
			}));
		};
	}, []);

	const context = React.useMemo(
		() => ({ field, controlId, parts, registerPart }),
		[field, controlId, parts, registerPart],
	);

	return <FieldContext.Provider value={context}>{children}</FieldContext.Provider>;
}

export function useFieldContext() {
	const context = React.useContext(FieldContext);
	if (!context) {
		throw new Error("TanStack Form Snap primitives must be used within Form.Field");
	}
	return context;
}

export function useFormField() {
	const { field, controlId, parts } = useFieldContext();
	const { value, meta } = useStore(field.store);
	const fieldValue: unknown = value;
	const errors: readonly unknown[] = meta.errors;
	const invalid = errors.length > 0;
	const describedBy = [
		...parts.description,
		...(invalid ? parts.message : []),
	].join(" ");

	return {
		name: field.name,
		controlId,
		value: fieldValue,
		errors,
		invalid,
		isValidating: meta.isValidating,
		describedBy: describedBy || undefined,
	};
}

export function useFieldPart(part: FieldPart, idProp?: string) {
	const { controlId, registerPart } = useFieldContext();
	const reactId = React.useId();
	const id = idProp ?? `${controlId}-${part}-${reactId}`;

	React.useEffect(() => registerPart(part, id), [registerPart, part, id]);

	return id;
}
