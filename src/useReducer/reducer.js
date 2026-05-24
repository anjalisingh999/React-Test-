// function reducer(state, action){
// switch(action.type){
//      case "INC":
//         return state +1;
//     case "DEC":
//         return state - 1;
//         default:
//             return state;
// }
// }
// export default reducer;


function reducer(state, action) {
    switch (action.type) {
        case "INC":
            return {
                ...state,
                count: state.count + 1
            };

        case "DEC":
            return {
                ...state, // some reason you dont want to update every components in the state thats why we copy state before performing any action
                count: state.count - 1
            };

        default:
            return state;
    }
}

export default reducer;