
// import API from "./api";

// // Get all tickets
// export const getAllTickets = async () => {
//   const response = await API.get("/tickets");

//   console.log("API Result:", response.data);

//   return response.data;
// };

// // Get single ticket
// export const getTicketById = async (id) => {
//   const response = await API.get(`/tickets/${id}`);
//   return response.data;
// };

// // Create ticket
// export const createTicket = async (ticketData) => {
//   const response = await API.post("/tickets", ticketData);
//   return response.data;
// };

// // Update ticket
// export const updateTicket = async (id, ticketData) => {
//   const response = await API.put(`/tickets/${id}`, ticketData);
//   return response.data;
// };

// // Delete ticket
// export const deleteTicket = async (id) => {
//   const response = await API.delete(`/tickets/${id}`);
//   return response.data;
// };
import API from "./api";

// Get all tickets with search, filters and pagination
export const getAllTickets = async (params = {}) => {
  const response = await API.get("/tickets", { params });
  return response.data;
};

// Get single ticket
export const getTicketById = async (id) => {
  const response = await API.get(`/tickets/${id}`);
  return response.data;
};

// Create ticket
export const createTicket = async (ticketData) => {
  const response = await API.post("/tickets", ticketData);
  return response.data;
};

// Update ticket
export const updateTicket = async (id, ticketData) => {
  const response = await API.put(`/tickets/${id}`, ticketData);
  return response.data;
};

// Delete ticket
export const deleteTicket = async (id) => {
  const response = await API.delete(`/tickets/${id}`);
  return response.data;
};