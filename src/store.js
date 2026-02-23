import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer'  
import { devtools, persist } from 'zustand/middleware'


export const counterStore = create(
    persist(
        devtools(
            immer(
                (set) => {
                    return {
                        count: 0,
                        incrementByFive: () => {
                            set((state) => {
                                if(state.count + 5 <= 15){
                                    state.count += 5
                                }
                            })
                        },

                        decrementByFive: () => {
                            set((state) => {
                                if(state.count - 5 >= 0){
                                    state.count -= 5
                                }
                            })
                        },

                        reset: () => {
                            set((state) => {
                                state.count = 0
                            })
                        }
                    }
                }
            )
        ),
        {
            name: 'counter-store'
        }
    )
)