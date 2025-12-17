import ListGroup from "./components/ListGroup";
import Alert from "./components/Alert";

function App() {
  // let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];
  //
  // const onSelectItem = (item: string) => {
  //   console.log(item);
  // };

  return (
    <div>
      <Alert>
        Hello <span>World!</span>
      </Alert>
      {/*<ListGroup items={items} heading="Cities" onSelectItem={onSelectItem} />*/}
    </div>
  );
}

export default App;
