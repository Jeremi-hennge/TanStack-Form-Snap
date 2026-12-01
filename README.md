# TanStack Form Snap

A headless React component library for [TanStack Form](https://tanstack.com/form).
The primitives connect labels, descriptions, validation messages, and grouped
controls to a TanStack field. You provide the markup and styles for your inputs.

## Installation

Build a package tarball from the repository with Node 24 and pnpm.

```sh
git clone https://github.com/Jeremi-hennge/TanStack-Form-Snap.git
cd TanStack-Form-Snap
pnpm install
pnpm release:pack
```

Copy the generated `.tgz` into your React 18+ app, then install it alongside
TanStack Form.

```sh
pnpm add ./tanstack-form-snap-0.1.0.tgz @tanstack/react-form@^1.33.6
```

## Usage

```tsx
import { useForm } from "@tanstack/react-form";
import { Form } from "tanstack-form-snap";

export function SignupForm() {
  const form = useForm({
    defaultValues: { email: "" },
    onSubmit: ({ value }) => console.log(value),
  });

  return (
    <Form.Root form={form}>
      <form.Field
        name="email"
        validators={{
          onBlur: ({ value }) =>
            value.trim() ? undefined : "Email is required",
        }}
      >
        {(field) => (
          <Form.Field field={field}>
            <Form.Label>Email</Form.Label>
            <Form.Control>
              <input type="email" autoComplete="email" />
            </Form.Control>
            <Form.Description>Use your work email address.</Form.Description>
            <Form.Message />
          </Form.Field>
        )}
      </form.Field>
      <button type="submit">Sign up</button>
    </Form.Root>
  );
}
```

## Primitives

| Primitive | Behavior |
| --- | --- |
| `Form.Root` | Renders a native form and calls `form.handleSubmit()`. Browser constraint validation is off by default so TanStack validators handle submission. You can also use your own native form. |
| `Form.Field` | Shares the field instance from TanStack's `form.Field` or `useField`. Define names, validators, and defaults in TanStack Form. Set `id` here to customize a single control's ID. |
| `Form.Control` | Slots accessibility attributes into one element. It binds supported native controls to the field and forwards refs and event handlers. |
| `Form.Label` | Associates a label with the control ID. |
| `Form.Description` | Adds its ID to the control's `aria-describedby` while mounted. |
| `Form.FieldErrors` / `Form.Message` | Renders validation messages and connects them to the control. Accepts a render function with `errors`, `message`, and `messages` for custom error formats. |
| `Form.Fieldset` / `Form.Legend` | Group and label related controls. Radio inputs share the field name and receive individual IDs. |
| `useFormField` | Reads field value, validation state, control ID, and description IDs from the nearest `Form.Field`. |

All primitives are also available as named exports.

### Control values

Use a string field for text inputs, textareas, single selects, and radios. A
multiple select uses a string array, a checkbox uses a boolean, and a number
input uses a number or `undefined` when empty. For radio groups, use one
`Form.Fieldset` and `Form.Legend`. Give each radio a label and a string value.

For custom components and file inputs, bind the field using its typed TanStack
API. The slotted component should forward its ref and accessibility props to its
interactive element.

```tsx
<Form.Control bind={false}>
  <CustomSelect
    value={field.state.value}
    onValueChange={field.handleChange}
    onBlur={field.handleBlur}
  />
</Form.Control>
```

## Local development

```sh
pnpm install
pnpm validate
pnpm example:dev
```

The example app includes a simple form and a signup form with Zod validation,
descriptions, a radio group, and reset.

## License

MIT. Adapted from React Hook Form Snap by Jeremi-Hennge.
