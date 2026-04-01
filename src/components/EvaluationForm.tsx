import { Formik, Form, Field, ErrorMessage } from "formik"
import { toFormikValidationSchema } from "zod-formik-adapter"
import { z } from "zod"

const schema = z.object({
  name: z.string("veuillez votre nom").min(3, "Minimum 3 caractères"),
  email: z.string("veuillez entrer un email").email("Email invalide"),
  note: z.coerce.number().min(1, "Minimum 1").max(5, "Maximum 5"),
  comment: z.string("pas obligatoire").max(200, "Maximum 200 caractères").optional(),
})

type FormValues = z.infer<typeof schema>

type Props = {
  onSubmit: (values: Record<string, string>) => void
}

export default function EvaluationForm({ onSubmit }: Props) {
  const initialValues: FormValues = {
    name: "",
    email: "",
    note: 1,
    comment: "",
  }

  function handleSubmit(values: FormValues, { resetForm }: { resetForm: () => void }) {
    onSubmit({
      name: values.name,
      email: values.email,
      note: String(values.note),
      comment: values.comment ?? "",
    })
    resetForm()
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={toFormikValidationSchema(schema)}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="form">

          <div className="form-group">
            <label htmlFor="name">Nom de l'évaluateur</label>
            <Field id="name" name="name" type="text" />
            <ErrorMessage name="name" component="p" className="form-error" />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <Field id="email" name="email" type="email" />
            <ErrorMessage name="email" component="p" className="form-error" />
          </div>

          <div className="form-group">
            <label htmlFor="note">Note (1 à 5)</label>
            <Field id="note" name="note" type="number" min={1} max={5} />
            <ErrorMessage name="note" component="p" className="form-error" />
          </div>

          <div className="form-group">
            <label htmlFor="comment">Commentaire (facultatif)</label>
            <Field id="comment" name="comment" as="textarea" />
            <ErrorMessage name="comment" component="p" className="form-error" />
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Envoi..." : "Valider"}
          </button>

        </Form>
      )}
    </Formik>
  )
}