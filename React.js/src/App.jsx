import { BrowserRouter, Link, Routes,Route } from 'react-router-dom';
import Cond from './component/Cond';
import Home from './component/Home';
import Procomp from './component/Procomp';
import Stcomp from './component/Stcomp';
import Local from './component/Local';
import Task from './component/Task/Task';

// import Demo from './component/Task/Demo';

import Twoway from './component/Twoway/Twoway';
import List from './component/Task/List';
import Apiinteg from './component/Api';
import ApiTwo from './component/ApiTwo';
// import Bus from './component/Bus';
// import Search from './component/Search';
function App(){
  return (
    <>
 


<div>
<BrowserRouter>

<nav>
<Link to={"/home"}>Home||</Link>
<Link to={"/cond"}>Condtional||</Link>
<Link to={"/state"}>useState||</Link>
<Link to={"/prpos"}>Props||</Link>
<Link to={"/local"}>Local||</Link>
<Link to={"/task"}>Task||</Link>
<Link to={"/list"}>List||</Link>

{/* <Link to={"/demo"}>Demo||</Link> */}
<Link to={"/two"}>Two||</Link>
<Link to={"/api"}>Api||</Link>
<Link to={"/api2"}>Api2||</Link>
{/* <Link to={"/bus"}>Bus||</Link> */}
{/* <Link to={"/search"}>Search</Link> */}

</nav>
<Routes>
  <Route path ='/home' element={<Home />} />
  <Route path ='/cond' element={<Cond isLoggedin={true} />} />
  <Route path ='/state' element={<Stcomp />} />
  <Route path ='/prpos' element={<Procomp msg={"value" } msg1={"value2"} />} />
  <Route path ='/local' element={<Local />}/>
  <Route path='/task' element={<Task />} />
  {/* <Route path='/demo' element={<Demo />}/> */}
  <Route path='/two' element={<Twoway />}/>
  <Route path='/list' element={<List />}/>
    <Route path='/api' element={<Apiinteg />}/>
    <Route path='/api2' element={<ApiTwo />}/>
    {/* <Route path='/bus' element={<Bus />}/> */}
    {/* <Route path='/search' element={<Search />}/> */}
    

</Routes>
</BrowserRouter>
</div>
</>
  );
}

export default App;
