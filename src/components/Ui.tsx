import type { ChangeEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-3xl px-5">{children}</div>
}

export function BigButton(props: {
  children: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
}) {
  const variant = props.variant ?? 'primary'

  const base =
    'w-full rounded-2xl px-6 py-4 text-lg font-semibold leading-none transition active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed'

  const styles: Record<typeof variant, string> = {
    primary: 'bg-slate-900 text-white hover:bg-slate-800',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    ghost: 'bg-transparent text-slate-900 hover:bg-slate-100'
  }

  if (props.href) {
    return (
      <Link className={`${base} ${styles[variant]} inline-flex items-center justify-center`} to={props.href}>
        {props.children}
      </Link>
    )
  }

  return (
    <button
      type={props.type ?? 'button'}
      className={`${base} ${styles[variant]}`}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.children}
    </button>
  )
}

export function Input(props: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
}) {
  return (
    <label className="block">
      <div className="mb-2 text-base font-semibold text-slate-900">{props.label}</div>
      <input
        className="w-full rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-slate-900"
        value={props.value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => props.onChange(e.target.value)}
        type={props.type ?? 'text'}
        placeholder={props.placeholder}
      />
    </label>
  )
}

export function TextArea(props: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
}) {
  return (
    <label className="block">
      <div className="mb-2 text-base font-semibold text-slate-900">{props.label}</div>
      <textarea
        className="min-h-[92px] w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-slate-900"
        value={props.value}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => props.onChange(e.target.value)}
        placeholder={props.placeholder}
      />
    </label>
  )
}

export function Badge({ color, children }: { color: 'gray' | 'green' | 'blue'; children: ReactNode }) {
  const styles: Record<typeof color, string> = {
    gray: 'bg-slate-100 text-slate-700',
    green: 'bg-emerald-100 text-emerald-800',
    blue: 'bg-sky-100 text-sky-800'
  }
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${styles[color]}`}>
      {children}
    </span>
  )
}

export function Modal(props: {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
  primaryText?: string
  onPrimary?: () => void
}) {
  if (!props.open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 p-4 sm:items-center">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
        <div className="text-xl font-extrabold">{props.title}</div>
        <div className="mt-3 text-base text-slate-700">{props.children}</div>

        <div className="mt-6 grid gap-3">
          {props.primaryText && props.onPrimary ? (
            <BigButton onClick={props.onPrimary}>{props.primaryText}</BigButton>
          ) : null}
          <BigButton variant="secondary" onClick={props.onClose}>
            Cerrar
          </BigButton>
        </div>
      </div>
    </div>
  )
}
