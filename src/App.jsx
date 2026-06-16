
import './App.css'
import Header from './components/Header'
import State from './Components/State'
function App() {
  

  return (
    <>
      <Header username={"johnsina"} email={"johnsina@gmail.com"} />
      <main className='h-screen w-screen flex justify-center items-center '>
        <h1>
          Main Contect
        </h1>
      </main>
      <State />
      <footer className='w-screen h-[200px] flex justify-center items-center'>
        footer
      </footer>
    </>
  )
}

export default App
