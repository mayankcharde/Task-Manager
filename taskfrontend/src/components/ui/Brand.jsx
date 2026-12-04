import Icon from './Icon.jsx'

function Brand({ light = false }) {
  return (
    <a
      className={`inline-flex w-fit items-center gap-2.5 text-lg font-bold tracking-tight no-underline ${light ? 'text-white' : 'text-slate-800'}`}
      href="/"
      aria-label="Daymark home"
    >
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-violet-600 text-white">
        <Icon name="check" size={18} />
      </span>
      <span>daymark</span>
    </a>
  )
}

export default Brand
