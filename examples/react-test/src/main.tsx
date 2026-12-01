import * as React from "react";
import { createRoot } from "react-dom/client";
import { Form } from "tanstack-form-snap";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { z } from "zod";
import "./styles.css";

type Page = "simple" | "full";

const simpleFormSchema = z.object({
	name: z.string().trim().min(1, "Name is required").max(8, "Name must be at most 8 characters"),
});

type SimpleFormValues = z.infer<typeof simpleFormSchema>;

const fullFormSchema = z.object({
	name: z.string().trim().min(1, "Name is required"),
	email: z.email("Enter a valid email address"),
	plan: z.enum(["starter", "pro"]),
});

type FullFormValues = z.infer<typeof fullFormSchema>;

function App() {
	const [page, setPage] = React.useState<Page>(() => getPageFromHash());

	React.useEffect(() => {
		const handleHashChange = () => setPage(getPageFromHash());

		window.addEventListener("hashchange", handleHashChange);
		return () => window.removeEventListener("hashchange", handleHashChange);
	}, []);

	return (
		<main className="min-h-screen bg-stone-100 px-6 py-10 text-stone-950">
			<div className="mx-auto grid w-full max-w-3xl gap-6">
				<header className="grid gap-4">
					<div>
						<h1 className="text-3xl font-semibold tracking-normal">
							TanStack Form Snap Test
						</h1>
						<p className="mt-2 text-sm text-stone-600">
							Accessible, headless form components for TanStack Form.
						</p>
					</div>

					<nav className="flex gap-2">
						<NavLink active={page === "simple"} href="#/simple">
							Simple
						</NavLink>
						<NavLink active={page === "full"} href="#/full">
							Full
						</NavLink>
					</nav>
				</header>

				{page === "simple" ? <SimpleFormPage /> : <FullFormPage />}
			</div>
		</main>
	);
}

function SimpleFormPage() {
	const [submitted, setSubmitted] = React.useState<SimpleFormValues | null>(null);
	const defaultValues: SimpleFormValues = { name: "" };
	const form = useForm({
		defaultValues,
		validationLogic: revalidateLogic({ mode: "submit", modeAfterSubmission: "change" }),
		validators: { onDynamic: simpleFormSchema },
		onSubmit: ({ value }) => setSubmitted(simpleFormSchema.parse(value)),
	});

	return (
		<section className="rounded-lg border border-stone-300 bg-white p-7 shadow-xl shadow-stone-200/70">
			<div className="mb-6">
				<h2 className="text-xl font-semibold tracking-normal">Simple Form</h2>
				<p className="mt-1 text-sm text-stone-600">
					One form, one field, one label, one input.
				</p>
			</div>

			<Form.Root form={form} className="grid gap-5">
				<form.Field name="name">
					{(field) => (
						<Form.Field field={field}>
							<div className="grid gap-2">
								<Form.Label className="text-sm font-semibold">Name</Form.Label>
								<Form.Control>
									<input
										className={inputClassName}
										placeholder="Ada Lovelace"
										type="text"
									/>
								</Form.Control>
								<Form.Message className={errorClassName} />
							</div>
						</Form.Field>
					)}
				</form.Field>

				<div className="flex justify-end">
					<button className={primaryButtonClassName} type="submit">
						Submit
					</button>
				</div>
			</Form.Root>

			{submitted ? <Result values={submitted} /> : null}
		</section>
	);
}

function FullFormPage() {
	const [submitted, setSubmitted] = React.useState<FullFormValues | null>(null);
	const defaultValues: FullFormValues = { name: "", email: "", plan: "starter" };
	const form = useForm({
		defaultValues,
		validationLogic: revalidateLogic({ mode: "blur", modeAfterSubmission: "change" }),
		validators: { onDynamic: fullFormSchema },
		onSubmit: ({ value }) => setSubmitted(fullFormSchema.parse(value)),
	});

	return (
		<section className="rounded-lg border border-stone-300 bg-white p-7 shadow-xl shadow-stone-200/70">
			<div className="mb-6">
				<h2 className="text-xl font-semibold tracking-normal">Full Form</h2>
				<p className="mt-1 text-sm text-stone-600">
					Validation, descriptions, errors, fieldset, and legend.
				</p>
			</div>

			<Form.Root form={form} className="grid gap-5">
				<form.Field name="name">
					{(field) => (
						<Form.Field field={field}>
							<div className="grid gap-2">
								<Form.Label className="text-sm font-semibold">Name</Form.Label>
								<Form.Control>
									<input className={inputClassName} placeholder="Ada Lovelace" />
								</Form.Control>
								<Form.Description className={descriptionClassName}>
									Use the name you want shown on the account.
								</Form.Description>
								<Form.Message className={errorClassName} />
							</div>
						</Form.Field>
					)}
				</form.Field>

				<form.Field name="email">
					{(field) => (
						<Form.Field field={field}>
							<div className="grid gap-2">
								<Form.Label className="text-sm font-semibold">Email</Form.Label>
								<Form.Control>
									<input
										className={inputClassName}
										placeholder="ada@example.com"
										type="email"
									/>
								</Form.Control>
								<Form.Description className={descriptionClassName}>
									Use an email address you check regularly.
								</Form.Description>
								<Form.FieldErrors className={errorClassName} />
							</div>
						</Form.Field>
					)}
				</form.Field>

				<form.Field name="plan">
					{(field) => (
						<Form.Field field={field}>
							<Form.Fieldset className="grid gap-3 rounded-lg border border-stone-300 p-4">
								<Form.Legend className="px-1 text-sm font-semibold">
									Plan
								</Form.Legend>
								<label className="flex items-center gap-2 text-sm font-medium">
									<Form.Control>
										<input
											className="size-4 accent-emerald-700"
											type="radio"
											value="starter"
										/>
									</Form.Control>
									Starter
								</label>
								<label className="flex items-center gap-2 text-sm font-medium">
									<Form.Control>
										<input
											className="size-4 accent-emerald-700"
											type="radio"
											value="pro"
										/>
									</Form.Control>
									Pro
								</label>
								<Form.Description className={descriptionClassName}>
									Choose the plan you want to start with.
								</Form.Description>
							</Form.Fieldset>
						</Form.Field>
					)}
				</form.Field>

				<div className="flex justify-end gap-2 pt-2">
					<button
						className={secondaryButtonClassName}
						type="button"
						onClick={() => form.reset()}
					>
						Reset
					</button>
					<button className={primaryButtonClassName} type="submit">
						Submit
					</button>
				</div>
			</Form.Root>

			{submitted ? <Result values={submitted} /> : null}
		</section>
	);
}

function NavLink({
	active,
	children,
	href,
}: {
	active: boolean;
	children: React.ReactNode;
	href: string;
}) {
	return (
		<a
			className={[
				"rounded-md border px-3 py-2 text-sm font-semibold",
				active
					? "border-emerald-700 bg-emerald-700 text-white"
					: "border-stone-300 bg-white text-stone-700 hover:bg-stone-50",
			].join(" ")}
			href={href}
		>
			{children}
		</a>
	);
}

function Result({ values }: { values: unknown }) {
	return (
		<pre className="mt-6 overflow-auto rounded-lg bg-stone-100 p-4 text-sm text-stone-800">
			{JSON.stringify(values, null, 2)}
		</pre>
	);
}

function getPageFromHash(): Page {
	return window.location.hash === "#/full" ? "full" : "simple";
}

const inputClassName =
	"w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-950 outline-none focus:border-emerald-700 focus:ring-3 focus:ring-emerald-100 data-[invalid]:border-red-600";

const descriptionClassName = "text-sm text-stone-600";

const errorClassName = "text-sm text-red-700";

const primaryButtonClassName =
	"rounded-md border border-emerald-700 bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800";

const secondaryButtonClassName =
	"rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-50";

createRoot(document.getElementById("root")!).render(<App />);
