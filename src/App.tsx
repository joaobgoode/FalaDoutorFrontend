import Layout from "./pages/layout"
import MainContent from "./pages/main-content"
import { MedicoProvider } from "./context/MedicoContext";
import { PacienteProvider } from "./context/PacienteContext";

function App() {
  return (
    <Layout>
      <MedicoProvider>
        <PacienteProvider>
          <MainContent />
        </PacienteProvider>
      </MedicoProvider>
    </ Layout>
  )
}

export default App
