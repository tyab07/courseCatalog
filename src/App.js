
import './App.css';
import NavBar from './components/NavBar';
import Filter from './components/Filter';
import Cards from './components/Cards';
import {data,courseApi} from './data';
import { useState,useEffect } from 'react';
import { toast } from 'react-toastify';
function App() {
  // //using useStates
   const [courses,setCourses]=useState(null);
   const [category,setCategory] = useState(data[0].title);
    useEffect(()=>
  {
    const fetchData =  async()=>
     {
      try{
       const  res = await fetch(courseApi);
       const data = await res.json();
      setCourses(data.data);
      }
      catch(error)
      {
        toast("The api is not load proppeerly");
      }
     }
     fetchData();
  },[]);
 

  //   </div>
  // );
 
  return(

    <div className='App'>
         <NavBar/>
         <Filter filter={data} category={category} setCategory={setCategory}/>
         <Cards courses ={courses} category={category}/>
         
    </div>
  );
}
export default App;
