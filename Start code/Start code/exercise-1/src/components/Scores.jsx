
 function ColorDecission ({value}){
  const style = `${value<50?'t-active':''}`
  return(
   <>
     <td className={style}>{value}</td>
   </>
  )
 }
 function Statistic({data}){ // step 4 bonus
  console.log(data);
  let Average = ((data.reduce((sum,data)=>sum+data.score,0))/data.length).toFixed(1)
  const Min = Math.min(...data.map((item=>item.score )));
  const Max = Math.max(...data.map((item=>item.score)));
  return(
    <div style={{backgroundColor:"white"}}>
      <tr>
        <td>Avg</td>
        <td>Min</td>
        <td>Max</td>
      </tr>
      <tr >
        <td>{Average}</td>
        <td>{Min}</td>
        <td>{Max}</td>
      </tr>
    </div>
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
             <Statistic data={data.courseResults}/>
            </tbody>
          </table>
        </div>
      </main>
  </>
 )
}
export default Scores;