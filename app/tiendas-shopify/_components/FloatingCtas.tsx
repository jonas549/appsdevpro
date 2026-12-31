// Barra inferior fija en móvil que lleva al formulario. Todo por CSS
// (breakpoint 860px, el del diseño), sin detectar el ancho en JS.
export default function FloatingCtas() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[65] border-t border-white/[0.08] bg-[#07090F]/85 px-3.5 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-lg min-[860px]:hidden">
      <a
        href="#formulario"
        className="block w-full rounded-xl bg-accent p-4 text-center text-[17px] font-semibold tracking-[-0.02em] text-white"
      >
        Quiero mi tienda
      </a>
    </div>
  )
}
