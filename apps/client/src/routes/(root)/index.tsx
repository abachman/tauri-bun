/** biome-ignore-all lint/suspicious/noConsole: temporary debugging */
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'

import Logo from '../../logo.svg'

export const Route = createFileRoute('/(root)/')({
  component: App,
})

function App() {
  const { serverApi } = Route.useRouteContext()

  const { data, refetch } = useQuery({
    queryKey: ['task1'],
    queryFn: serverApi.tasks.task1,
  })

  return (
    <>
      <div className="h-screen w-screen flex items-center justify-center flex-col">
        <img src={Logo} alt="logo" width={200} />
        <h1 className="text-white text-3xl font-bold">Tauri + Bun</h1>
        <div>
          <button
            onClick={() => refetch().then(console.log)}
            className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
          >
            Retrigger Query
          </button>
          <Link to="/dashboard" className="text-blue-500 block my-2">
            Go to Dashboard
          </Link>
        </div>
        <p className="text-white">{JSON.stringify({ data }, null, 2)}</p>
      </div>
    </>
  )
}
