import { useState } from 'react'
import PerfilCard from "./Components/PerfilCard.jsx"
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4">Tarjetas de Perfil</h2>

      <div className="d-flex flex-wrap justify-content-center gap-4">

        <PerfilCard
          nombre="Gabriela Castillo"
          edad={18}
          profesion="Desarrolladora"
          ciudad="El Salvador"
          foto="https://i.pravatar.cc/150?img=47"
        />

        <PerfilCard
          nombre="Iván Hernández"
          edad={18}
          profesion="Diseñador"
          ciudad="México"
          foto="https://i.pravatar.cc/150?img=12"
        />

        <PerfilCard
          nombre="Fabiola Fuentes"
          edad={17}
          profesion="Analista"
          ciudad="Honduras"
          foto="https://i.pravatar.cc/150?img=32"
        />

      </div>
    </div>
  );
}

export default App;
