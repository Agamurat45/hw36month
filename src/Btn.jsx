import { counterStore } from "./store"

const Btn = () => {
    const increment = counterStore(s => s.increment);
    const reset = counterStore(s => s.reset); 
    const decrement = counterStore(s => s.decrement); 
    const incrementByFive = counterStore(s => s.incrementByFive);
    const decrementByFive = counterStore(s => s.decrementByFive);

    return (
        <div>

            <button onClick={() => {
                reset()  
            }}>reset</button>

            <button onClick={() => {
                decrementByFive()
            }}>-5</button>

            <button onClick={() => {
                incrementByFive()
            }}>+5</button>
        </div>
    )
}

export default Btn