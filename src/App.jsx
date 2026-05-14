import { IdCard } from "./IdCard"
import "./sample.css"

function App() {

  const h2Style = {
    color: "blue",
    backgroundColor: "red"
}

  return (
    <>
      <h1 className="abc">Hello react component</h1>
      <h2 style={h2Style}>xyz</h2>
      <img src="xyz"/>
      <IdCard studentName="Kisoi" id="MS-101" course="Intro to web applications"/>
      <IdCard studentName="Cindy" id="MS-201" course="Intro to server applications">
        <p>Hello world</p>
        <p>Iam a child here</p>
      </IdCard>
    </>
  )
}

function SampleComponent(){
  return (
    <p>hello world</p>
  )
}

const PI = 22/7

export { SampleComponent, PI }

export default App
