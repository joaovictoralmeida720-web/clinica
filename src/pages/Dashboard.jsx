
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './paginas.css'

function Dashboard() {
    return (
        <PaginaLayout>
            <div className="pagina-dashboard">

                <h2>Bem-vindo à clínica!</h2>
                <p>
                    Acompanhe os principais indicadores
                    da sua clínica.
                </p>

                <div className="indicadores">

                    <CartaoIndicador
                        titulo="Total de pacientes"
                        valor="140"
                    />

                    <CartaoIndicador
                        titulo="Total de médicos"
                        valor="18"
                    />

                    <CartaoIndicador
                        titulo="Consultas agendadas"
                        valor="32"
                    />

                </div>
            </div>
        </PaginaLayout>
    )
}

export default Dashboard
