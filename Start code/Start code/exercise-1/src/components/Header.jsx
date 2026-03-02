import pnLogo from "../assets/pn-logo.png"
function Header({name_batch}){
 return(
  <>
      <header id="header">
        <img src={pnLogo} alt="PN Logo" />
        <h1>Students results for ({name_batch})</h1>
      </header>
  </>
 )
}
export default Header