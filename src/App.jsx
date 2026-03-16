import './App.css'
// import './style.css'

function Style1() {


  return (
    <h1 style={{ color: "blue", fontSize: "30px", textAlign: "center"}}>
      My First React Style
    </h1>
  )
}

// export default App


function Style2() {
  return (
    <div className='box'>
      Learning React Styling
    </div>
  )
}

// export default App


function Styel3() {
  const buttonStyle = {
    backgroundColor: "purple",
    color: "white",
    padding: "10px",
    border: "none"
  };

  return (
    <button style={buttonStyle}>
      Click Me
    </button>
  );
}

// export default App


function App() {
  return (
    <>
      <h1>React Core Concepts</h1>
      {/* <Style1></Style1>
      <Style2></Style2>
      <Style3></Style3> */}
      <Students name="Abrar" dept="cst"></Students>
      <Students name="Fahim" dept="cst"></Students>
      <Students name="Hasib" dept="cst"></Students>
      <Students name="Kishor" dept="cst"></Students>
      <Students name="Nayeem" dept="cst"></Students>
      <Student name="Abrar" age="20"></Student>
      <Student name="Fahim" age="18"></Student>

    </>
  )
}

function Student({name, age}) {
  return (
    <div className='student'>
      <h1 style={{fontSize: "30px"}}>{name}</h1>
      <p>{age}</p>
    </div>
  );
}

function Students(props) {
  return (
    <div className='student'>
      <h3>Name: {props.name}</h3>
      <p>Dept: {props.dept}</p>
    </div>
  )
}


export default App