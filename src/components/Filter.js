import './Filter.css';

function Filter(props)
{
  function filterhandler(title)
  {
    props.setCategory(title);
     console.log(title);
  }
    return(
       
        <div className='filter'> 
         {props.filter.map((data)=>
        {
           return(
          <button className='f1' onClick={()=>{filterhandler(data.title)}}>
            {data.title}
          </button>
           );
        })}
        </div>
    );
}

export default Filter;