import  ActionType  from '../constants/action-types.js';
export const setProducts = products => {
    return {
        type: ActionType.SET_PRODUCTS,
        payload: products
    }
}

export const selectedProducts = products => {
    return {
        type: ActionType.SELECTED_PRODUCT,
        payload: products
    }
}

export const removeSelectedProduct = () => {
    return {
      type: ActionType.REMOVE_SELECTED_PRODUCT,
    };
  };