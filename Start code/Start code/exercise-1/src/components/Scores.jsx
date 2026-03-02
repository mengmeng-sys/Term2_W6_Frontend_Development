
 function ColorDecission ({value}){
  const style = `${value<50?'t-active':''}`
  return(
   <>
     <td className={style}>{value}</td>
   </>
  )
 }
 function Scores (data){
 return(
  <>
       <main className="scores-container">
        <div class="scores">
          <h1>{data.courseName}</h1>
          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
               {data.courseResults.map((val,_)=>              
               <tr>
                <td>{val.firstName}</td>
                <td>{val.lastName}</td>
                <ColorDecission value={val.score}/>    
              </tr>
             )}
            </tbody>
          </table>
        </div>
      </main>
  </>
 )
}
export default Scores;