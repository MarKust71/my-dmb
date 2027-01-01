import { CheckCircledIcon } from '@radix-ui/react-icons'

type FormSuccessProps = {
  message: string
}

export const FormSuccess = ({ message }: FormSuccessProps) => {
  if (!message) return null

  return (
    <div
      role="status"
      className="flex items-center gap-x-2 rounded-md bg-primary/15 p-3 text-sm text-primary"
    >
      <CheckCircledIcon className="h-4 w-4 shrink-0" />

      <p>{message}</p>
    </div>
  )
}
