import { Outlet } from "react-router"
import type { Route } from '../about/+types';


export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Friendly App" },
    { name: "description", content: "Custom website development" },
  ];
}


const MainLayouts = () => {
  return (
    <> 
    <section className="max-w-6xl mx-auto px-6 my-8">
        <Outlet />
    </section>
    </>
  )
}

export default MainLayouts
