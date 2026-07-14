import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  hcp_name: "",
  interaction_type: "",
  interaction_date: "",
  attendees: "",
  discussion: "",
  topics_discussed: "",
  resources_shared: "",
  summary: "",
  follow_up_actions: "",
  sentiment: "",
};

const formSlice = createSlice({
  name: "interactionForm",

  initialState,

  reducers: {

    setFormData: (state, action) => {

      return {
        ...state,
        ...action.payload,
      };

    },

    updateField: (state, action) => {

      state[action.payload.field] =
        action.payload.value;

    },

    clearForm: () => initialState,

  },

});

export const {
  setFormData,
  updateField,
  clearForm,
} = formSlice.actions;

export default formSlice.reducer;