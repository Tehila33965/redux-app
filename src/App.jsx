import Settings from './features/settings/Settings'
import Button from "./features/settings/Button";
import List from "./features/settings/List";
import './App.css'

function App() {
  return (
    <>
      <Settings />
      <Button
        hebrewText="לחצי עליי"
        englishText="Click me"
        onClick={() => alert("clicked!")}
      />
      <List
        hebrewItems={["פריט 1", "פריט 2", "פריט 3"]}
        englishItems={["Item 1", "Item 2", "Item 3"]}
      />
    </>
  )
}

export default App
