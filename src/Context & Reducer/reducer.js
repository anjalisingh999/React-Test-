function reducer(state, action){
switch(action.type){
     case 'ADD':
        return{ //curly brace because state is a object where we can fix and change things
        ...state,
        todos:[...state.todos,action.payload] //todo is array inside state object
        } 

        default:
            return state;
}
}
export default reducer;