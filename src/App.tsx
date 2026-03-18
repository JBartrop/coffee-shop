import gsap from 'gsap';
import CoffeeShop from './coffeeShop'
import Error from './error'
import MainLayout from './layout/mainLayout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);


function App() {
  const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Error />, 
    children: [
      {
        path: "/",
        element: <CoffeeShop />,
      },
    ]
  },
  {
    path: "*",
    element: <Error />,
  }
])

  return (
    <section>
      <section className='max-w-325 bg-background text-foreground mx-auto'>
        <RouterProvider router={router} />
      </section>
    </section>
  )
}

export default App
