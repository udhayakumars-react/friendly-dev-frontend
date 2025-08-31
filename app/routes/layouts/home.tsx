import { Outlet } from "react-router"
import Hero from "~/components/Hero";

const HomeLayouts = () => {
  return (
    <>
    <Hero name='Udhayakumar' />
    <section className="max-w-6xl mx-auto px-6 my-8">
        <Outlet />
    </section>
    </>
  )
}

export default HomeLayouts
