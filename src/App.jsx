import Doctorcard from "./component/Doctorcard";
import Navbar from "./component/Navbar";
import Section from "./component/Section";

function App() {
  return (
    <>...30
      <div>
        <Navbar />
      </div>

      <div>
        <Section />
      </div>

     <div className='doctorcontainer'>
        <Doctorcard name='Manager Varun' specialization='Gynacolog ist' gender='male'/>
        <Doctorcard name='Junior Manager' specialization='Orthopeadic' gender='male'/>
        <Doctorcard name='Badrachala Ramayya' specialization='Urologist' gender='male'/>
        <Doctorcard name='Tulasi Teja' specialization='psychology' gender='male'/>
        <Doctorcard name='Ravi Varma' specialization='Cardiologist' gender='male'/>
      </div>
    </>
  );
}

export default App;