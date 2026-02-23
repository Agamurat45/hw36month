import { counterStore } from "./store"

const Num =  () => {
    const count = counterStore(store => store.count);
  return (
    <div>
        <h1>{count}</h1>
    </div>
  )
}

export default Num;
