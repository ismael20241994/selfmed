import {Routes, Route} from 'react-router-dom';
import RX from './pages/rx';
import MD from './pages/medic';
import Pac from './pages/utents';
import MyConsults from './pages/consultas'
import Login from './pages/login/login_sing_up';
import DSB from './pages/myDashBord';
import Regc from './pages/regCons';
import RegistConsultas from './pages/registoConsultas';
import Clinica from './pages/clinicas';
import Atestado from './pages/atestadoMedico';
import Carinho_atestado from './pages/carinho';
import PrivateRoute from './pages/hooks/protectRoutes';
import Atestado_manege from './pages/update_atestado';
import Farmacia from './pages/farmacia';
import User_farmacia from './pages/user_farmacia';
import Login_clinic_farm from "./pages/components/login_clinic_and_farm";
import Car_farmacia from './pages/carinho/carinho_farmacia';
import Produtos from './pages/farm_produts/farm_produts';
function App() {
  return (
      <Routes>
          <Route path='/dsh' element ={<DSB/>}></Route>
          <Route path='/regc' element = {<Regc/>}></Route>
          <Route path='/allCons' element= {<RegistConsultas/>}></Route>
          <Route path='/clinic' element={<Clinica/>}></Route>
          <Route path="/rx" element={<RX/>}></Route>
          <Route path="/md" element={<MD/>}></Route>
          <Route path='/updt_atest' element={<Atestado_manege/>}></Route>
          <Route path='/farmacia' element={<Login_clinic_farm/>}></Route>
          <Route path='/' element ={<Login/>}></Route>
          <Route path="/list" element={<MyConsults />} />
          <Route path="/car_atestado" element={<Carinho_atestado />}/>
          <Route path='/Car_farmacia' element={<Car_farmacia/>}/>
          <Route path='/' element ={<Login/>}></Route>
          {/* Todas as rotas protegidas */}
          <Route  element={<PrivateRoute />}>
            <Route path='/add_produts' element = {<Produtos/>}></Route>

            <Route path="/pac" element={<Pac/>} />
            <Route path="/atestado" element={<Atestado />} />
            <Route path='/farm' element={<Farmacia/>}></Route>
            <Route path='/user_farm' element={<User_farmacia/>}></Route>
          </Route>
      </Routes>
   
  )
}

export default App
