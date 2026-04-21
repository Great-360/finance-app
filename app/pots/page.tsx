import { Plus } from 'lucide-react'

const Pots = () => {
  return (
     <div className='flex-1 min-w-0 p-6'>
        <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pots</h1>
        <button className="flex items-center gap-2 bg-gray-900 text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-gray-700 transition-colors">
          <Plus size={16} />
          Add Pot
        </button>
         </div>

      </div>
  )
}

export default Pots