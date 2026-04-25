function Footer() {
  return (
    <footer className="mt-10 bg-[#6b1f2a] px-6 py-10 text-[#f8f5f0]">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 text-center sm:gap-4">
        <p className="text-3xl font-normal tracking-wide [font-family:'Cormorant_Garamond',Georgia,serif]">
          Ivanna Hidalgo
        </p>
        <p className="text-sm [font-family:'DM_Sans','Inter','Avenir_Next','Segoe_UI',sans-serif]">
          ivannahb18@gmail.com
        </p>
        <p className="text-sm [font-family:'DM_Sans','Inter','Avenir_Next','Segoe_UI',sans-serif]">
          @doradexplorawr
        </p>
        <p className="pt-2 text-xs tracking-[0.08em] [font-family:'DM_Sans','Inter','Avenir_Next','Segoe_UI',sans-serif]">
          © {new Date().getFullYear()} Ivanna Hidalgo. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
